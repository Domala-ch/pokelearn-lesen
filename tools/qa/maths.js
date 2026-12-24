// Every generated question of all grades: can the answer be typed (keypad + keys), is it accepted, does the explanation reckon correctly?
//   node tools/qa/maths.js <url>
const {chromium}=require("playwright");(async()=>{const b=await chromium.launch(),url=process.argv[2]||"http://localhost:8770/index.html";const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on("pageerror",e=>errs.push(e.message));
await p.addInitScript(()=>{localStorage.setItem("pl-family-asked","1");localStorage.setItem("lernquest.v1",JSON.stringify({name:"Nico",grade:6,gradeSet:true,region:"ost",deck:[],wishes:[],progress:{},cards:{},history:{},coins:1}))});
await p.goto(url);await p.waitForFunction("typeof stateReady!=='undefined'&&stateReady");let bad=0;const say=(ok,t)=>{if(!ok)bad++;console.log((ok?"OK   ":"FAIL ")+t)};
const r=await p.evaluate(()=>{const bad=[],ex={};let n=0,why=0,typed=0;
 // every «left = right» in an explanation is reckoned again
 const val=x=>{x=x.replace(/['’\s]/g,"").replace(/,/g,".").replace(/−/g,"-").replace(/·/g,"*").replace(/:/g,"/");return/^[\d.()+*\/-]+$/.test(x)?Function("return "+x)():null};
 const sums=t=>{const out=[];String(t).replace(/<[^>]+>/g," ").split(/[.;](?=\s|$)|, (?=also|dann|denn|gerundet)|(?<=[\p{L}\/]\d*): (?=[\d])|\bund\b|\balso\b|\bdenn\b/u).forEach(c=>{if(/Franken|\d (h|min|k?g|[ckm]?m|[dc]?l|Fr|Rp)\b/.test(c))return;const S=c.split("=").map(x=>x.replace(/^.*?(?=[\d(−-])/s,"").replace(/[^\d)]*$/,"").trim());if(S.length>1){const v=S.map(x=>x?val(x):null);for(let i=1;i<v.length;i++)if(v[i]!=null&&v[i-1]!=null&&Math.abs(v[i]-v[i-1])>.006)out.push(c.trim())}});return out};
 for(let g=1;g<=9;g++){S.grade=g;for(const s of gradeSubjects())for(const t of topicsFor(s)){if(!t.gen)continue;for(let k=0;k<400;k++){const q=questionFor(t.ids[0]);if(!q){bad.push("null "+t.ids[0]);break}n++;if(q.check||q.kind==="mc")continue;typed++;
  if(!checkAnswer(q,q.a[0]).ok)bad.push("refused "+q.q+" "+q.a);const pad=padFor(q);
  if(pad){const keys="0123456789.,"+pad.map(x=>x[1]).join("");if(!q.a.some(a=>[...a].every(c=>keys.includes(c)||c===" "&&pad.some(x=>/Rest/.test(x[1])))))bad.push("untypable "+q.q+" → "+q.a[0]);
   if(/^\d+,\d+$/.test(q.a[0])&&!checkAnswer(q,q.a[0].replace(",",".")).ok)bad.push("dot refused "+q.q)}
  if(s==="ma"){why++;if(/undefined|NaN/.test(q.rule))bad.push("rule "+q.rule);if(q.rule!==(MA[t.key]||MG[t.key]||{}).rule)sums(q.rule).forEach(x=>bad.push("wrong sum «"+x+"» in "+q.q));const e=ex[g+" "+t.key]=ex[g+" "+t.key]||new Set();if(e.size<4)e.add(q.q.replace(/<[^>]+>/g,"")+" → "+q.a[0]+" | "+q.rule+" | "+(pad||[]).map(x=>x[0]).join(" "))}}}}
 return{n,why,typed,bad:[...new Set(bad)],ex:Object.fromEntries(Object.entries(ex).map(([k,v])=>[k,[...v]]))}});
if(process.argv[3])for(const k in r.ex)console.log(k+"\n   "+r.ex[k].join("\n   "));
say(!r.bad.length,`${r.n} questions, ${r.typed} typed: all can be typed and are accepted, all explanations reckon correctly`);r.bad.slice(0,20).forEach(x=>console.log("     "+x));
// by hand: the fraction from the screenshot, with the key
await p.evaluate(()=>{S.grade=6;const t=topicsFor("ma").find(t=>t.key==="brueche");let q;const g=MA.brueche.gen;MA.brueche.gen=()=>{for(;;){const x=g();if(/Kürze/.test(x.q))return x}};startRound("ma",t,"mittel")});
const a=await p.evaluate(()=>R.q.a[0]);const[z,ne]=a.split("/");await p.keyboard.type(z);await p.locator('.keys [data-k="/"]').click();await p.keyboard.type(ne);
say(await p.evaluate(a=>document.querySelector(".ans").value===a&&document.activeElement===document.querySelector(".ans"),a),"fraction key writes at the cursor and the field stays active");
if(process.argv[4])await p.screenshot({path:process.argv[4]});await p.keyboard.press("Enter");say(await p.evaluate(()=>document.getElementById("fb").className.includes("good")),"the fraction counts as correct");
say(!errs.length,"no script errors "+errs);await b.close();process.exit(bad?1:0)})()

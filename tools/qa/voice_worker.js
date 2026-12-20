// The voice worker itself (voice/st3.js) with the real voice model: sentences made ahead for the language course.
//   – a sentence made ahead comes back as "made", with the speed exactly as it was asked for (that is the key it is kept under)
//   – it steps aside at once when a sentence has to be spoken now, and is still delivered afterwards
//   – the worker does not keep such sentences itself (the page does), ordinary warm-ups are kept as before
// Needs the model files in voice/st3 (they are in the repository). Takes one to three minutes on a small machine.
const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch({args:["--disable-dev-shm-usage"]});let pass=0,fail=0;const T=(n,ok,x)=>{ok?pass++:fail++;console.log((ok?"PASS":"FAIL")+" "+n+(x?" – "+x:""))};
const p=await b.newPage();p.on("pageerror",e=>{console.log("PAGEERR",e.message);fail++});p.on("console",m=>{if(m.type()==="error")console.log("CONSOLE",m.text().slice(0,200))});
const base=(process.argv[2]||"http://localhost:8770/index.html").replace(/[^/]*$/,"");await p.goto(base+"version.txt");
await p.evaluate(base=>{const w=window.__w=new Worker(base+"voice/st3.js",{type:"module"}),log=window.__log=[],t0=performance.now();
 w.postMessage({type:"nogpu"});
 w.onmessage=e=>{const m=e.data||{};if(m.type==="tick"||m.type==="progress"||m.type==="info")return;log.push({type:m.type,id:m.id,text:m.text,speed:m.speed,voice:m.voice,lang:m.lang,n:m.audio?m.audio.length:0,sr:m.sr,at:Math.round(performance.now()-t0),msg:m.message})};
 w.onerror=e=>log.push({type:"workererror",msg:e.message})},base);
const log=()=>p.evaluate(()=>window.__log),send=m=>p.evaluate(m=>window.__w.postMessage(m),m),until=async(f,ms)=>{const t=Date.now();for(;;){const l=await log();if(f(l))return l;if(l.some(x=>x.type==="workererror")||Date.now()-t>ms)return l;await p.waitForTimeout(250)}};
const LONG="Meine Schwester wohnt seit vielen Jahren in einem kleinen Haus am See und fährt jeden Morgen mit dem Velo zur Arbeit in die Stadt.",NOW="Guten Morgen.";
// 1) one sentence made ahead
await send({type:"warm",back:true,items:[{text:"Wie heisst du?"}],lang:"de",voice:"F3",speed:.82,prio:.5});
let l=await until(l=>l.some(x=>x.type==="made"),240000);const m1=l.find(x=>x.type==="made");
T("a sentence made ahead comes back as «made», with sound",!!m1&&m1.n>8000&&m1.sr===44100&&m1.text==="Wie heisst du?",JSON.stringify(m1||l.slice(-2)));
T("under the speed, voice and language it was asked for",!!m1&&m1.speed===.82&&m1.voice==="F3"&&m1.lang==="de",JSON.stringify(m1&&[m1.speed,m1.voice,m1.lang]));
if(!m1){console.log(`\n${pass} passed, ${fail+1} failed (the voice model did not answer)`);await b.close();process.exit(1)}
const one=m1.at;
// 2) asked for again: the worker has not kept it – it is made again (the page keeps what it gets)
await p.evaluate(()=>{window.__log.length=0});const t2=Date.now();await send({type:"warm",back:true,items:[{text:"Wie heisst du?"}],lang:"de",voice:"F3",speed:.82,prio:.5});
l=await until(l=>l.some(x=>x.type==="made"),120000);const again=Date.now()-t2;
// an ordinary warm-up is kept: the same sentence asked for to be spoken comes at once
await send({type:"warm",items:[{text:"Bis bald."}],lang:"de",voice:"F3",speed:.9,prio:.5});await p.waitForTimeout(300);await send({type:"synth",id:1,text:"Bis bald.",lang:"de",voice:"F3",speed:.9});
l=await until(l=>l.some(x=>x.type==="audio"&&x.id===1),120000);await p.evaluate(()=>{window.__log.length=0});const t3=Date.now();await send({type:"synth",id:2,text:"Bis bald.",lang:"de",voice:"F3",speed:.9});
l=await until(l=>l.some(x=>x.type==="audio"&&x.id===2),60000);const kept=Date.now()-t3;
T("the worker does not keep sentences made ahead, but keeps ordinary ones as before",again>400&&kept<400,`made again in ${again} ms; kept one answered in ${kept} ms`);
// 3) a long sentence is being made ahead; one that has to be spoken now goes first
await p.evaluate(()=>{window.__log.length=0});await send({type:"warm",back:true,items:[{text:LONG}],lang:"de",voice:"F3",speed:.82,prio:.5});
await p.waitForTimeout(Math.max(600,Math.min(2500,one/3)));const t4=Date.now();await send({type:"synth",id:3,text:NOW,lang:"de",voice:"F3",speed:.82});
l=await until(l=>l.some(x=>x.type==="audio"&&x.id===3),240000);const wait=Date.now()-t4,first=l.find(x=>x.type==="audio"||x.type==="made");
T("a sentence needed now goes before the one being made ahead",!!first&&first.type==="audio"&&first.id===3,JSON.stringify(l.map(x=>x.type+(x.id||""))));
l=await until(l=>l.some(x=>x.type==="made"&&x.text===LONG),300000);const late=l.find(x=>x.type==="made"&&x.text===LONG);
T("the sentence that stepped aside is still delivered afterwards",!!late&&late.n>100000,JSON.stringify(late&&{n:late.n,at:late.at}));
// 4) how long the urgent sentence waited, compared with making it alone (for the record; machines differ)
await p.evaluate(()=>{window.__log.length=0});const t5=Date.now();await send({type:"synth",id:4,text:"Guten Abend.",lang:"de",voice:"F3",speed:.82});l=await until(l=>l.some(x=>x.type==="audio"&&x.id===4),120000);const alone=Date.now()-t5;
T("it waited about as long as a sentence of its length takes alone",wait<alone*2.5+1500,`${wait} ms behind a long sentence being made; ${alone} ms alone`);
// 5) the same sentence asked for now while it is being made ahead: it is not started twice, and arrives both ways
await p.evaluate(()=>{window.__log.length=0});await send({type:"warm",back:true,items:[{text:"Ich komme aus der Schweiz und wohne in Zug."}],lang:"de",voice:"F3",speed:.82,prio:.5});await p.waitForTimeout(700);
await send({type:"synth",id:5,text:"Ich komme aus der Schweiz und wohne in Zug.",lang:"de",voice:"F3",speed:.82});
l=await until(l=>l.some(x=>x.type==="audio"&&x.id===5)&&l.some(x=>x.type==="made"),240000);
T("asked for now while being made ahead: one computation, delivered to both",l.filter(x=>x.type==="audio"&&x.id===5).length===1&&l.filter(x=>x.type==="made").length===1,JSON.stringify(l.map(x=>x.type+(x.id||""))));
console.log(`\n${pass} passed, ${fail} failed   (one short sentence: ${one} ms including loading the model)`);await b.close();process.exit(fail?1:0)})();

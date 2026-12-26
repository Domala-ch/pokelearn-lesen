// the tutor's fixed texts: complete in all four languages, the same shape everywhere, typographically clean, and none unused
const fs=require("fs"),path=require("path"),SRC=path.join(__dirname,"../../tutor/src");
global.window={};require(path.join(SRC,"01-data.js"));const D=window.__TU_DATA,{LANGS,UI,SAY,UNITS,GRAM,LEVELS}=D;
let pass=0,fail=0;const T=(n,ok,x)=>{ok?pass++:fail++;console.log((ok?"PASS":"FAIL")+" "+n+(x?" – "+x:""))};
const keys=Object.keys(UI.de),flat=v=>Array.isArray(v)?v.flatMap(flat):v&&typeof v==="object"?Object.values(v).flatMap(flat):[String(v)];
// a text can have a form for the woman and for the man who teaches: {f, m}
const gen=v=>!!v&&typeof v==="object"&&!Array.isArray(v)&&("f" in v||"m" in v),res=(v,g)=>gen(v)?v[g]:v;
const shape=v=>{v=res(v,"f");return Array.isArray(v)?"["+v.length+"]":v&&typeof v==="object"?"{"+Object.keys(v).sort().join(",")+"}":"s"};
const ph=s=>(s.match(/\{\w+\}/g)||[]).sort().join("");

let bad=[];for(const l of LANGS)for(const k of keys){const v=UI[l][k];if(v===undefined||flat(v).some(s=>!s.trim()))bad.push(l+"."+k)}
T("every text exists in German, French, Portuguese and English",!bad.length,bad.join(", "));
bad=keys.filter(k=>LANGS.some(l=>shape(UI[l][k])!==shape(UI.de[k])));T("lists have the same length in every language",!bad.length,bad.join(", "));
bad=keys.filter(k=>{const a=flat(res(UI.de[k],"f")).map(ph);return LANGS.some(l=>["f","m"].some(g=>flat(res(UI[l][k],g)).map(ph).join("|")!==a.join("|")))});T("placeholders are the same in every language, for Lena and for Leo",!bad.length,bad.join(", "));
bad=[];for(const l of LANGS)for(const k of keys){const v=UI[l][k];if(gen(v)&&!(Object.keys(v).sort().join()==="f,m"&&typeof v.f==="string"&&typeof v.m==="string"&&v.f!==v.m))bad.push(l+"."+k)}T("a text that depends on the tutor has a form for the woman and one for the man",!bad.length,bad.join(", "));
bad=[];for(const l of LANGS)for(const k of keys)if(flat(UI[l][k]).some(s=>/\bLena\b|\bLeo\b/.test(s)))bad.push(l+"."+k);T("no text names a tutor outright – the name is filled in",!bad.length,bad.join(", "));
bad=[];for(const [l,re] of [["de",/\b[Ss]ie (schreibt|passt)|utorin\b/],["fr",/\b[Ee]lle\b|utrice\b|[Cc]ontente\b/],["pt",/\b[Ee]la\b|\bA \{T\}|a \{T\}|tutora\b/],["en",/\b[Ss]he\b|\bher\b/]])for(const k of keys){const v=UI[l][k];if(flat(gen(v)?v.m:v).some(s=>re.test(s)))bad.push(l+"."+k)}T("nothing said about Leo uses a woman's forms",!bad.length,bad.join(", "));
bad=[];for(const l of ["fr","pt","en"])for(const k of keys)if(flat(UI[l][k]).some(s=>/\s…/.test(s)))bad.push(l+"."+k);T("no space before an ellipsis in French, Portuguese and English",!bad.length,bad.join(", "));
bad=keys.filter(k=>flat(UI.fr[k]).some(s=>/ [?!:;»]|« /.test(s)));T("French: a no-break space before ? ! : ; and inside « »",!bad.length,bad.join(", "));
bad=[];for(const l of LANGS)for(const k of keys)if(flat(UI[l][k]).some(s=>/\(e?s\)|\(n\)|\(en\)/.test(s)))bad.push(l+"."+k);T("no «word(s)» stand-ins for a plural",!bad.length,bad.join(", "));
bad=keys.filter(k=>flat(UI.de[k]).some(s=>/ß/.test(s)));T("German texts use Swiss spelling (no ß)",!bad.length,bad.join(", "));
bad=[];for(const l of LANGS)for(const k of keys)if(flat(UI[l][k]).some(s=>/ {2}|^\s|\s$/.test(s)&&k!=="quote"))bad.push(l+"."+k);T("no stray spaces",!bad.length,bad.join(", "));
bad=keys.filter(k=>/^n[A-Z]|^dictLeft$/.test(k)&&LANGS.some(l=>!(Array.isArray(UI[l][k])&&UI[l][k].length===2&&UI[l][k].every(s=>s.includes("{n}")))));T("counted things have a form for one and for several",!bad.length,bad.join(", "));
// gendered wording would be wrong for half the learners
bad=[];for(const [l,re] of [["fr",/\bprêt\b|\bcontent\b|\bsûr\b/i],["pt",/\bpronto\b|\bbem-vindo\b|\bobrigado\b/i]])for(const k of keys)if(flat(UI[l][k]).some(s=>re.test(s)))bad.push(l+"."+k);T("texts about the learner do not assume a gender",!bad.length,bad.join(", "));

// what Lena says
bad=[];for(const l of Object.keys(SAY))for(const k of Object.keys(SAY[l])){const v=SAY[l][k];if(flat(gen(v)?v.m:v).some(s=>/[Cc]ontente\b|\b(pronta|cansada|obrigada)\b/.test(s)))bad.push(l+"."+k)}T("Leo speaks of himself as a man",!bad.length&&gen(SAY.fr.greet),bad.join(", "));
const sk=Object.keys(SAY.de).sort().join(",");bad=Object.keys(SAY).filter(l=>Object.keys(SAY[l]).sort().join(",")!==sk||flat(SAY[l]).some(s=>!s.trim()));T("Lena's lines are complete in every language and variant (incl. Brazilian Portuguese)",!bad.length&&!!SAY["pt-br"],bad.join(", "));
bad=Object.keys(SAY).filter(l=>["greet","bye"].some(k=>flat(SAY[l][k]).some(x=>!x.includes("{n}"))));T("greeting and goodbye use the learner's name",!bad.length,bad.join(", "));
T("Brazilian lines differ from the European ones where the forms differ",SAY["pt-br"].greet!==SAY.pt.greet&&/você/.test(SAY["pt-br"].check)&&!/você/.test(SAY.pt.check));

// the course
bad=[];for(const lv of LEVELS){if((UNITS[lv]||[]).length!==8)bad.push(lv);(UNITS[lv]||[]).forEach((u,i)=>{if(u.length!==4||u.some(s=>!s||!s.trim()))bad.push(lv+i)})}T("every level has eight units with a title in every language",!bad.length,bad.join(", "));
bad=[];for(const l of LANGS)for(const lv of LEVELS)if(!GRAM[l]||(GRAM[l][lv]||[]).length!==8||GRAM[l][lv].some(s=>!s))bad.push(l+lv);T("every unit has its grammar focus in every language taught",!bad.length,bad.join(", "));
bad=[];for(const lv of LEVELS)UNITS[lv].forEach((u,i)=>{if(/ [?!:;]/.test(u[1])||/\s…/.test(u[1])||/\s…/.test(u[2])||/\s…/.test(u[3]))bad.push(lv+i)});T("unit titles follow the same typography",!bad.length,bad.join(", "));

// texts and code fit together
const code=["02-core.js","03-ui.js","04-modes.js"].map(f=>fs.readFileSync(path.join(SRC,f),"utf8")).join("\n");
const used=new Set();for(const m of code.matchAll(/\b(?:t|tn|lbl)\(\s*"(\w+)"/g))used.add(m[1]);for(const m of code.matchAll(/\btnL\([^,]+,\s*"(\w+)"/g))used.add(m[1]);for(const m of code.matchAll(/\bt\([^()]*\?\s*"(\w+)"\s*:\s*"(\w+)"\)/g)){used.add(m[1]);used.add(m[2])}
for(const m of code.matchAll(/(?:\bL|UI\.de|UI\[[^\]]+\])\.(\w+)/g))used.add(m[1]);for(const m of code.matchAll(/t\(lvl\)|t\(r\.err==="denied"\?"micDenied":"noMic"\)/g)){["goodPron","okPron","weakPron","micDenied","noMic"].forEach(k=>used.add(k))}
bad=[...used].filter(k=>/^[a-z]/.test(k)&&!keys.includes(k)&&!["length","from","to","title","goal","dialogue","check","vocab","grammar","exercises","write","shadow","roleplay","chk","tu","hs","pre","open","id","map","filter","forEach","push","slice"].includes(k));
T("every text the code asks for exists",!bad.length,bad.join(", "));
const dep=keys.filter(k=>LANGS.some(l=>gen(UI[l][k])||flat(UI[l][k]).some(s=>s.includes("{T}"))));
bad=dep.filter(k=>new RegExp("(?<!tx\\()(?:\\bL|UI\\.de|UI\\[[^\\]]+\\])\\."+k+"\\b").test(code));T("texts that depend on the tutor are never shown raw",dep.length>10&&!bad.length,bad.join(", "));
bad=keys.filter(k=>!used.has(k)&&!new RegExp('"'+k+'"').test(code));T("no text is left over unused",!bad.length,bad.join(", "));

console.log(`\n${pass} passed, ${fail} failed`);process.exit(fail?1:0);

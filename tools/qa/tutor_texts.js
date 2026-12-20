// the tutor's fixed texts: complete in all four languages, the same shape everywhere, typographically clean, and none unused
const fs=require("fs"),path=require("path"),SRC=path.join(__dirname,"../../tutor/src");
global.window={};require(path.join(SRC,"01-data.js"));const D=window.__TU_DATA,{LANGS,UI,SAY,UNITS,GRAM,LEVELS}=D;
let pass=0,fail=0;const T=(n,ok,x)=>{ok?pass++:fail++;console.log((ok?"PASS":"FAIL")+" "+n+(x?" – "+x:""))};
const keys=Object.keys(UI.de),flat=v=>Array.isArray(v)?v.flatMap(flat):v&&typeof v==="object"?Object.values(v).flatMap(flat):[String(v)];
const shape=v=>Array.isArray(v)?"["+v.length+"]":v&&typeof v==="object"?"{"+Object.keys(v).sort().join(",")+"}":"s";
const ph=s=>(s.match(/\{\w+\}/g)||[]).sort().join("");

let bad=[];for(const l of LANGS)for(const k of keys){const v=UI[l][k];if(v===undefined||flat(v).some(s=>!s.trim()))bad.push(l+"."+k)}
T("every text exists in German, French, Portuguese and English",!bad.length,bad.join(", "));
bad=keys.filter(k=>LANGS.some(l=>shape(UI[l][k])!==shape(UI.de[k])));T("lists have the same length in every language",!bad.length,bad.join(", "));
bad=keys.filter(k=>{const a=flat(UI.de[k]).map(ph);return LANGS.some(l=>flat(UI[l][k]).map(ph).join("|")!==a.join("|"))});T("placeholders are the same in every language",!bad.length,bad.join(", "));
bad=[];for(const l of ["fr","pt","en"])for(const k of keys)if(flat(UI[l][k]).some(s=>/\s…/.test(s)))bad.push(l+"."+k);T("no space before an ellipsis in French, Portuguese and English",!bad.length,bad.join(", "));
bad=keys.filter(k=>flat(UI.fr[k]).some(s=>/ [?!:;»]|« /.test(s)));T("French: a no-break space before ? ! : ; and inside « »",!bad.length,bad.join(", "));
bad=[];for(const l of LANGS)for(const k of keys)if(flat(UI[l][k]).some(s=>/\(e?s\)|\(n\)|\(en\)/.test(s)))bad.push(l+"."+k);T("no «word(s)» stand-ins for a plural",!bad.length,bad.join(", "));
bad=keys.filter(k=>flat(UI.de[k]).some(s=>/ß/.test(s)));T("German texts use Swiss spelling (no ß)",!bad.length,bad.join(", "));
bad=[];for(const l of LANGS)for(const k of keys)if(flat(UI[l][k]).some(s=>/ {2}|^\s|\s$/.test(s)&&k!=="quote"))bad.push(l+"."+k);T("no stray spaces",!bad.length,bad.join(", "));
bad=keys.filter(k=>/^n[A-Z]|^dictLeft$/.test(k)&&LANGS.some(l=>!(Array.isArray(UI[l][k])&&UI[l][k].length===2&&UI[l][k].every(s=>s.includes("{n}")))));T("counted things have a form for one and for several",!bad.length,bad.join(", "));
// gendered wording would be wrong for half the learners
bad=[];for(const [l,re] of [["fr",/\bprêt\b|\bcontent\b|\bsûr\b/i],["pt",/\bpronto\b|\bbem-vindo\b|\bobrigado\b/i]])for(const k of keys)if(flat(UI[l][k]).some(s=>re.test(s)))bad.push(l+"."+k);T("texts about the learner do not assume a gender",!bad.length,bad.join(", "));

// what Lena says
const sk=Object.keys(SAY.de).sort().join(",");bad=Object.keys(SAY).filter(l=>Object.keys(SAY[l]).sort().join(",")!==sk||flat(SAY[l]).some(s=>!s.trim()));T("Lena's lines are complete in every language and variant (incl. Brazilian Portuguese)",!bad.length&&!!SAY["pt-br"],bad.join(", "));
bad=Object.keys(SAY).filter(l=>["greet","bye"].some(k=>!SAY[l][k].includes("{n}")));T("greeting and goodbye use the learner's name",!bad.length,bad.join(", "));
T("Brazilian lines differ from the European ones where the forms differ",SAY["pt-br"].greet!==SAY.pt.greet&&/você/.test(SAY["pt-br"].check)&&!/você/.test(SAY.pt.check));

// the course
bad=[];for(const lv of LEVELS){if((UNITS[lv]||[]).length!==8)bad.push(lv);(UNITS[lv]||[]).forEach((u,i)=>{if(u.length!==4||u.some(s=>!s||!s.trim()))bad.push(lv+i)})}T("every level has eight units with a title in every language",!bad.length,bad.join(", "));
bad=[];for(const l of LANGS)for(const lv of LEVELS)if(!GRAM[l]||(GRAM[l][lv]||[]).length!==8||GRAM[l][lv].some(s=>!s))bad.push(l+lv);T("every unit has its grammar focus in every language taught",!bad.length,bad.join(", "));
bad=[];for(const lv of LEVELS)UNITS[lv].forEach((u,i)=>{if(/ [?!:;]/.test(u[1])||/\s…/.test(u[1])||/\s…/.test(u[2])||/\s…/.test(u[3]))bad.push(lv+i)});T("unit titles follow the same typography",!bad.length,bad.join(", "));

// texts and code fit together
const code=["02-core.js","03-ui.js","04-modes.js"].map(f=>fs.readFileSync(path.join(SRC,f),"utf8")).join("\n");
const used=new Set();for(const m of code.matchAll(/\b(?:t|tn|lbl)\(\s*"(\w+)"/g))used.add(m[1]);for(const m of code.matchAll(/\btnL\([^,]+,\s*"(\w+)"/g))used.add(m[1]);for(const m of code.matchAll(/\bt\([^()]*\?\s*"(\w+)"\s*:\s*"(\w+)"\)/g)){used.add(m[1]);used.add(m[2])}
for(const m of code.matchAll(/(?:\bL|UI\.de|UI\[[^\]]+\])\.(\w+)/g))used.add(m[1]);for(const m of code.matchAll(/t\(lvl\)|t\(r\.err==="denied"\?"micDenied":"noMic"\)/g)){["goodPron","okPron","weakPron","micDenied","noMic"].forEach(k=>used.add(k))}
bad=[...used].filter(k=>/^[a-z]/.test(k)&&!keys.includes(k)&&!["length","from","to","title","goal","dialogue","check","vocab","grammar","exercises","write","shadow","roleplay","chk","map","filter","forEach","push","slice"].includes(k));
T("every text the code asks for exists",!bad.length,bad.join(", "));
bad=keys.filter(k=>!used.has(k)&&!new RegExp('"'+k+'"').test(code));T("no text is left over unused",!bad.length,bad.join(", "));

console.log(`\n${pass} passed, ${fail} failed`);process.exit(fail?1:0);

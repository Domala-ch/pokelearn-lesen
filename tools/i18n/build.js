#!/usr/bin/env node
// App language: makes i18n/fr.json and i18n/en.json from tools/i18n/texts.json.
//   texts.json is a list of [German, French, English]. The German text is exactly what the app shows (see index.html, "APP LANGUAGE").
//   A text with values in it is a pattern: {0} any short value, {#0} a number. In the translation: {0} the value as it is,
//   {~0} the value looked up in the list too (a subject, a unit), {_0} the same with a small first letter,
//   {*0} every item of a list "a, b, c" looked up.
// Run it after every change to texts.json:  node tools/i18n/build.js      (tools/release.sh runs it too)
const fs=require("fs"),path=require("path"),root=path.join(__dirname,"..",".."),T=require("./texts.json");
const frSp=s=>s.replace(/ ([?!:;»])/g,"\u00a0$1").replace(/« /g,"«\u00a0").replace(/^: /,"\u00a0: ").replace(/(\d) %/g,"$1\u00a0%");
let err=0;const fail=m=>{console.error("✗ "+m);err++};
const seen=new Set();
for(const li of [1,2]){const lang=li===1?"fr":"en",x={},p=[];
 for(const e of T){if(!Array.isArray(e)||e.length!==3||e.some(v=>typeof v!=="string"||!v.trim())){fail("not [German, French, English]: "+JSON.stringify(e).slice(0,80));continue}
  const k=e[0];let t=e[li];if(li===1){if(seen.has(k))fail("twice in the list: "+k.slice(0,70));seen.add(k)}
  const have=new Set((k.match(/\{#?\d\}/g)||[]).map(a=>a.replace(/\D/g,"")));
  for(const m of t.matchAll(/\{[~_*]?(\d)\}/g))if(!have.has(m[1]))fail(lang+": value {"+m[1]+"} is not in the German text: "+k.slice(0,70));
  if(/[{}]/.test(t.replace(/\{[~_*]?\d\}/g,"")))fail(lang+": odd brace in: "+t.slice(0,70));
  if(/\{#?\d\}\{#?\d\}/.test(k))fail("two values side by side cannot be told apart: "+k.slice(0,70));
  if(lang==="fr")t=frSp(t);
  if(have.size)p.push([k,t]);else x[k]=t}
 // the pattern with the most fixed text is tried first
 const fixed=k=>k.replace(/\{#?\d\}/g,"").length;p.sort((a,b)=>fixed(b[0])-fixed(a[0])||a[0].localeCompare(b[0]));
 fs.mkdirSync(path.join(root,"i18n"),{recursive:true});fs.writeFileSync(path.join(root,"i18n",lang+".json"),JSON.stringify({x,p}));
 console.log(lang+": "+Object.keys(x).length+" texts, "+p.length+" patterns, "+Math.round(fs.statSync(path.join(root,"i18n",lang+".json")).size/1024)+" kB")}
if(err){console.error(err+" problem(s)");process.exit(1)}

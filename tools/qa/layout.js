// what "fits on every device" means, measured in the page: nothing wider than the screen, nothing cut off,
// everything that can be tapped is big enough for a finger, and no text is too small to read
// usage in a test: const problems=await page.evaluate(require("./layout.js").audit,{root:"#tuRoot"})
exports.audit=function(o){o=o||{};const W=innerWidth,root=document.querySelector(o.root||"body")||document.body,out=[],MIN=o.min||40;
 const vis=e=>{const r=e.getBoundingClientRect(),cs=getComputedStyle(e);return r.width>0&&r.height>0&&cs.visibility!=="hidden"&&cs.display!=="none"&&+cs.opacity>0&&!e.closest("[hidden]")};
 const name=e=>{const t=(e.getAttribute("aria-label")||e.innerText||e.placeholder||"").replace(/\s+/g," ").trim().slice(0,28);return e.tagName.toLowerCase()+(e.id?"#"+e.id:e.className&&typeof e.className==="string"?"."+e.className.split(" ")[0]:"")+(t?" «"+t+"»":"")};
 if(document.documentElement.scrollWidth>W+1)out.push("page wider than the screen ("+document.documentElement.scrollWidth+" > "+W+")");
 {const m=document.querySelector("main");if(m&&m.scrollWidth>m.clientWidth+1)out.push("the page scrolls sideways ("+m.scrollWidth+" > "+m.clientWidth+")")}
 const scrollsX=e=>{for(let p=e.parentElement;p&&p!==document.body;p=p.parentElement){const c=getComputedStyle(p).overflowX;if((c==="auto"||c==="scroll")&&p.scrollWidth>p.clientWidth)return true}return false};
 root.querySelectorAll("*").forEach(e=>{if(!vis(e))return;const r=e.getBoundingClientRect();if((r.right>W+1||r.left<-1)&&!scrollsX(e))out.push("off the screen: "+name(e)+" ("+Math.round(r.left)+"…"+Math.round(r.right)+")")});
 root.querySelectorAll("button,a[href],input,textarea,select,summary,label.btn").forEach(e=>{if(!vis(e)||e.disabled||e.type==="hidden")return;let r=e.getBoundingClientRect();const lab=e.closest("label");if(lab&&(e.type==="checkbox"||e.type==="radio"||e.type==="file"))r=lab.getBoundingClientRect();
  if(r.width<MIN-.5||r.height<MIN-.5)out.push("small to tap ("+Math.round(r.width)+"×"+Math.round(r.height)+"): "+name(e))});
 const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const seen=new Set();for(let n=tw.nextNode();n;n=tw.nextNode()){const e=n.parentElement;if(!e||!n.nodeValue.trim()||seen.has(e)||!vis(e))continue;seen.add(e);const fs=parseFloat(getComputedStyle(e).fontSize);if(fs<12)out.push("small text ("+fs+"px): "+name(e))}
 root.querySelectorAll("*").forEach(e=>{if(!vis(e)||e.children.length)return;const cs=getComputedStyle(e);if(cs.overflowX==="hidden"&&cs.textOverflow!=="ellipsis"&&e.scrollWidth>e.clientWidth+1)out.push("cut off: "+name(e))});
 return [...new Set(out)]};

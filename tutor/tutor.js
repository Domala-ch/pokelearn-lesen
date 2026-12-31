/* PokeLearn – Sprachtutorin «Lena». Built from tutor/src – change the sources there, then run tutor/src/build.sh. */
(function(){if(document.getElementById("tuCss"))return;const s=document.createElement("style");s.id="tuCss";s.textContent="#v-tutor .tu{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--tu-ok:var(--good,#1f9d6b);--tu-no:var(--bad,#d9534f)}#v-tutor .tu p{margin:0}.tu-top{display:flex;align-items:center;gap:8px}.tu-ttl{flex:1;min-width:0;font-family:var(--display);font-weight:600;font-size:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tu-ic{flex:none;width:40px;height:40px;border-radius:12px;background:var(--surface);border:1px solid var(--line);display:grid;place-items:center;color:var(--ink);font-weight:700;font-size:13px}.tu-ic.off{color:var(--muted)}.tu-ic.on{color:var(--teal);border-color:var(--teal)}.tu-stage{position:relative;z-index:4;height:min(25vh,230px);min-height:150px;border-radius:var(--r);overflow:hidden;box-shadow:var(--shadow);transition:height .25s;background:#b9bab6}.tu-stage::after{content:\"\";position:absolute;inset:0;z-index:1;pointer-events:none;border-radius:inherit;background:radial-gradient(120% 100% at 50% 40%,rgba(0,0,0,0) 62%,rgba(18,20,26,.22) 100%)}.tu-dot,.tu-vload,.tu-sub{z-index:2}.tu[data-screen=lesson] .tu-stage,.tu[data-screen=talk] .tu-stage{position:sticky;top:-10px;height:min(27vh,230px);min-height:170px}.tu[data-screen=setup] .tu-stage{height:min(22vh,180px);min-height:140px}#v-tutor .tu.typing .tu-stage{height:118px;min-height:118px}.tu-stage canvas,.tu-still{position:absolute;inset:0;width:100%;height:100%;display:block}.tu-still{object-fit:cover;object-position:50% 18%;transition:opacity .5s}.tu-stage canvas{opacity:0;transition:opacity .5s}.tu-stage.live canvas{opacity:1}.tu-stage.live .tu-still{opacity:0}.tu-dot{position:absolute;top:10px;left:10px;display:none;gap:4px;padding:7px 9px;border-radius:99px;background:rgba(20,28,38,.6)}.tu-dot i{width:6px;height:6px;border-radius:50%;background:#fff;opacity:.5;animation:tuDot 1s infinite}.tu-dot i:nth-child(2){animation-delay:.15s}.tu-dot i:nth-child(3){animation-delay:.3s}.tu-stage[data-state=thinking] .tu-dot{display:flex}.tu-stage[data-state=listening] .tu-dot{display:flex;background:rgba(217,83,79,.9)}@keyframes tuDot{0%,100%{opacity:.35;transform:none}40%{opacity:1;transform:translateY(-2px)}}.tu-vload{position:absolute;top:10px;right:10px;font-size:12px;padding:5px 9px;border-radius:99px;background:rgba(20,28,38,.6);color:#fff}.tu-sub{position:absolute;left:8px;right:8px;bottom:8px;background:rgba(20,28,38,.74);color:#fff;border-radius:14px;padding:8px 12px;font-size:15px;line-height:1.35;max-height:48%;overflow:auto;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}.tu-sub small{display:block;opacity:.82;font-size:12.5px;margin-top:2px}.tu-prog{display:flex;gap:4px}.tu-prog i{flex:1;height:5px;border-radius:99px;background:var(--line)}.tu-prog i.done{background:var(--teal)}.tu-prog i.on{background:var(--accent)}.tu-body{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;align-content:start;min-height:120px}#v-tutor .tu>*,.tu-body>*{min-width:0;max-width:100%}.tu-h1{font-size:26px}.tu-h2{font-size:21px;line-height:1.2}.tu-s{font-size:13px}.tu-center{display:grid;grid-template-columns:minmax(0,1fr);gap:10px;justify-items:center;text-align:center}.tu-center .row{justify-content:center;flex-wrap:wrap}.tu-wrap{flex-wrap:wrap}.tu-who{display:grid;gap:10px}.tu-p{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:12px 14px}.tu-av{flex:none;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;color:#fff;font-family:var(--display);font-weight:600;font-size:21px;background:var(--muted)}.tu-pn{display:grid;min-width:0}.tu-pn b{font-size:17px}.tu-pn small{color:var(--muted);font-size:13px}.tu-add{border-style:dashed;background:transparent;box-shadow:none}.tu-add .tu-av{background:var(--surface-2);color:var(--ink)}.tu-form{display:grid;grid-template-columns:minmax(0,1fr);gap:14px}.tu-form .f{display:grid;gap:4px}.tu-chips,.tu-phr,.tu-pool,.tu-line{display:flex;flex-wrap:wrap;gap:8px}.tu-chip{max-width:100%;white-space:normal;text-align:left;padding:8px 13px;border-radius:99px;border:1.5px solid var(--line);background:var(--surface);color:var(--ink);font-size:15px}.tu-chip.on{border-color:var(--teal);background:var(--teal);color:#fff}.tu-chip:disabled{opacity:.55}.tu-lv,.tu-opts{display:grid;gap:8px}#v-tutor .opt{display:block;width:100%;text-align:left;padding:12px 14px;border-radius:14px;border:1.5px solid var(--line);background:var(--surface);color:var(--ink);font-size:16px;font-weight:500}#v-tutor .opt b{color:var(--teal);margin-right:6px}.tu-lv .opt{font-weight:500}#v-tutor .opt.on{border-color:var(--teal);box-shadow:0 0 0 2px var(--teal) inset}#v-tutor .opt.good{border-color:var(--tu-ok);background:color-mix(in srgb,var(--tu-ok) 14%,var(--surface))}#v-tutor .opt.bad{border-color:var(--tu-no);background:color-mix(in srgb,var(--tu-no) 12%,var(--surface))}#v-tutor .opt.tu-dk{color:var(--muted);border-style:dashed;text-align:center}.tu-check{display:flex;gap:10px;align-items:flex-start}.tu-check input{width:22px;height:22px;margin-top:2px}.tu-check small{display:block;color:var(--muted);font-size:13px}.tu-del{justify-self:start;color:var(--tu-no)}.tu-lvbig{font-family:var(--display);font-size:54px;font-weight:700;color:var(--teal);line-height:1}.tu-spin{width:30px;height:30px;border-radius:50%;border:3px solid var(--line);border-top-color:var(--teal);animation:tuSpin .9s linear infinite;flex:none}@keyframes tuSpin{to{transform:rotate(360deg)}}.tu-today{display:grid;gap:8px}.tu-path{display:flex;gap:5px}.tu-path i{flex:1;height:8px;border-radius:99px;background:var(--line)}.tu-path i.done{background:var(--teal)}.tu-path i.on{background:var(--accent)}.tu-start{width:100%;display:flex;justify-content:center;align-items:center;gap:8px;font-size:17px;padding:14px}.tu-prep{display:flex;gap:12px;align-items:center}.tu-prep small{display:block;color:var(--muted);font-size:13px}.tu-warn{color:var(--tu-no);font-size:14px}.tu-warnc{color:var(--tu-no)!important;font-weight:600}.tu-modes{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.tu-m{position:relative;display:grid;gap:4px;justify-items:center;padding:12px 4px;color:var(--ink)}.tu-m b{font-size:13px;font-weight:600}.tu-m svg{color:var(--teal)}.tu-badge{position:absolute;top:6px;right:6px;min-width:20px;height:20px;padding:0 5px;border-radius:99px;background:var(--accent);color:#fff;font-size:12px;font-weight:700;display:grid;place-items:center}.tu-skills{display:grid;gap:8px}.tu-lvrow{display:flex;gap:6px}.tu-lvrow span{flex:1;text-align:center;padding:5px 0;border-radius:10px;background:var(--surface-2);color:var(--muted);font-weight:700;font-size:13px}.tu-lvrow .done{background:color-mix(in srgb,var(--teal) 22%,var(--surface));color:var(--ink)}.tu-lvrow .on{background:var(--teal);color:#fff}.tu-sk{display:grid;grid-template-columns:96px 1fr 44px;gap:8px;align-items:center;font-size:14px}.tu-sk small{color:var(--muted);text-align:right;font-size:12.5px}.tu-bar{height:8px;border-radius:99px;background:var(--line);overflow:hidden}.tu-bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--teal),var(--indigo))}.tu-links{justify-content:center}.tu-count{display:flex;justify-content:space-between;align-items:baseline;font-size:14px;color:var(--muted)}.tu-count b{color:var(--ink);font-family:var(--display);font-size:16px}.tu-q{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}.tu-qt{font-size:19px;line-height:1.4;font-weight:500}.tu-big{font-size:23px;text-align:center}.tu-gap{display:inline-block;width:3.2em;border-bottom:2.5px solid var(--accent);margin:0 .15em;vertical-align:baseline;height:1em}.tu-wrong{background:color-mix(in srgb,var(--tu-no) 9%,var(--surface));border-radius:12px;padding:10px 12px}.tu-hintl{font-size:14px;color:var(--muted)}.tu-field{display:grid;gap:6px;min-width:0;flex:1}.tu-field input,.tu-field textarea{width:100%;font:inherit;font-size:17px;padding:12px 14px;border-radius:14px;border:1.5px solid var(--line);background:var(--surface);color:var(--ink)}.tu-field textarea{resize:vertical;line-height:1.45}.tu-keys{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:0 28px 2px 0;-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 28px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 28px),transparent)}.tu-keys::-webkit-scrollbar{display:none}.tu-keys button{flex:none;min-width:40px;height:40px;border-radius:10px;border:1px solid var(--line);background:var(--surface-2);color:var(--ink);font-size:17px}.tu-line{min-height:46px;padding:8px;border-radius:14px;border:1.5px dashed var(--line);align-items:center}.tu-fb{display:grid;gap:6px;padding:14px;border-radius:var(--r);border:1.5px solid}.tu-fb.ok{border-color:var(--tu-ok);background:color-mix(in srgb,var(--tu-ok) 10%,var(--surface))}.tu-fb.no{border-color:var(--tu-no);background:color-mix(in srgb,var(--tu-no) 8%,var(--surface))}.tu-fb>b{font-family:var(--display);font-size:18px}.tu-fb.ok>b{color:var(--tu-ok)}.tu-fb.no>b{color:var(--tu-no)}.tu-why{font-size:14.5px;color:var(--muted)}.tu-fb .btn{justify-self:stretch;margin-top:4px}.tu-cmp{font-size:18px;line-height:1.5}.w-ok{color:var(--tu-ok)}.w-no{color:var(--tu-no);text-decoration:underline wavy;text-underline-offset:4px}.tu-dlg{display:grid;gap:8px}.tu-ln{display:grid;gap:2px;max-width:88%;text-align:left;padding:9px 13px;border-radius:16px 16px 16px 5px;background:var(--surface);border:1.5px solid var(--line);color:var(--ink);font-size:16.5px;justify-self:start}.tu-ln.r{justify-self:end;border-radius:16px 16px 5px 16px;background:color-mix(in srgb,var(--teal) 10%,var(--surface))}.tu-ln.on{border-color:var(--accent);box-shadow:0 0 0 2px color-mix(in srgb,var(--accent) 35%,transparent)}.tu-ln small{color:var(--muted);font-size:12px;font-weight:700}.tu-ln em{font-style:normal;color:var(--muted);font-size:13.5px}.tu-hid{filter:blur(6px);user-select:none;opacity:.7}.tu-voc{display:grid;gap:8px}.tu-v{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:2px 10px;text-align:left;padding:10px 13px;border-radius:14px;background:var(--surface);border:1.5px solid var(--line);color:var(--ink);font-size:16px}.tu-v span{color:var(--muted)}.tu-v small{grid-column:1/-1;color:var(--muted);font-size:13.5px;font-style:italic}.tu-gr{display:grid;grid-template-columns:minmax(0,1fr);gap:10px}.tu-tab{width:100%;border-collapse:collapse;font-size:16px}.tu-tab th,.tu-tab td{text-align:left;padding:7px 10px;border-bottom:1px solid var(--line)}.tu-tab th{color:var(--muted);font-weight:600;width:42%}.tu-tab td{font-weight:600}.tu-ex{display:flex;gap:10px;align-items:center;width:100%;text-align:left;padding:9px 12px;border-radius:14px;background:var(--surface-2);color:var(--ink);font-size:16px}.tu-ex svg{flex:none;color:var(--teal)}.tu-ex span{display:grid}.tu-ex small{color:var(--muted);font-size:13.5px}.tu-ex b{font-weight:600}.tu-tip{padding:10px 12px;border-radius:12px;background:color-mix(in srgb,var(--gold) 20%,var(--surface));font-size:14.5px}.tu-goal{font-size:17px}.tu-goal span{color:var(--muted)}.tu-microw{display:flex;justify-content:center;align-items:center;gap:16px}.tu-mic{flex:none;width:68px;height:68px;border-radius:50%;background:linear-gradient(140deg,var(--teal),var(--indigo));color:#fff;display:grid;place-items:center;box-shadow:var(--shadow)}.tu-mic.small{width:46px;height:46px}.tu-mic.busy{opacity:.55;animation:tuPulse 1.6s infinite}.tu-mic.on{background:var(--tu-no);animation:tuPulse 1.1s infinite}@keyframes tuPulse{0%{box-shadow:0 0 0 0 rgba(217,83,79,.5)}100%{box-shadow:0 0 0 16px rgba(217,83,79,0)}}.tu-scene{padding:4px 14px;font-size:14.5px}.tu-scene summary{cursor:pointer;line-height:1.35;padding:10px 0;min-height:40px}.tu-scene summary span{color:var(--muted)}.tu-scene[open]{display:grid;gap:8px}.tu-msgs{display:grid;gap:8px;align-content:start;padding:2px;min-height:90px}.tu-dock{position:sticky;bottom:-24px;z-index:5;display:grid;gap:8px;padding:10px 0 26px;background:linear-gradient(to top,var(--bg) 82%,transparent)}.tu-b{max-width:86%;padding:9px 13px;border-radius:16px;font-size:16.5px;line-height:1.35}.tu-b.t{justify-self:start;background:var(--surface);border:1.5px solid var(--line);border-bottom-left-radius:5px}.tu-b.u{justify-self:end;background:var(--teal);color:#fff;border-bottom-right-radius:5px}.tu-b em{display:block;font-style:normal;font-size:13.5px;opacity:.75;margin-top:2px}.tu-fix{margin-top:6px;padding-top:6px;border-top:1px solid rgba(255,255,255,.35);font-size:14.5px}.tu-fix small{display:block;opacity:.85;font-size:13px}.tu-hintbox{padding:10px 12px;border-radius:12px;background:color-mix(in srgb,var(--gold) 20%,var(--surface));font-size:15px}.tu-say{display:flex;gap:10px;align-items:flex-start}.tu-say .tu-mic{width:56px;height:56px}.tu-send{flex:none;width:48px;height:48px;border-radius:50%;background:var(--accent);color:#fff;display:grid;place-items:center}.tu-say .tu-keys{display:none}.tu.typing .tu-say .tu-keys{display:flex}.tu-type{flex:1;display:flex;gap:8px;align-items:flex-start;min-width:0}.tu-corr{display:grid;grid-template-columns:minmax(0,1fr);gap:9px}.tu-strong{color:var(--tu-ok);font-weight:600}.tu-mine{font-size:17px;line-height:1.5}.tu-mine mark{background:color-mix(in srgb,var(--tu-no) 22%,transparent);color:inherit;border-radius:4px;padding:0 2px}.tu-fixes,.tu-list{display:grid;gap:8px;list-style:none;padding:0;margin:0}.tu-fixes li{display:grid;gap:2px;padding:8px 10px;border-radius:12px;background:var(--surface-2);font-size:15.5px}.tu-fixes s{color:var(--tu-no)}.tu-fixes b{color:var(--tu-ok)}.tu-fixes small{color:var(--muted);font-size:13.5px}.tu-tag{justify-self:start;font-style:normal;font-size:12.5px;font-weight:700;color:var(--muted)}.tu-list li{padding-left:14px;position:relative;font-size:15px}.tu-list li:before{content:\"\";position:absolute;left:0;top:.6em;width:6px;height:6px;border-radius:50%;background:var(--teal)}.tu-model summary{cursor:pointer;color:var(--muted);font-size:14.5px;padding:10px 0;min-height:40px}.tu-model p{margin-top:2px}.tu-done{width:64px;height:64px;border-radius:50%;background:var(--tu-ok);color:#fff;font-size:34px;display:grid;place-items:center}.tu-score b{font-family:var(--display);font-size:26px}.tu-pts{font-weight:700;color:var(--gold)}.tu-adapt{padding:9px 12px;border-radius:12px;background:var(--surface-2);font-size:15px}.tu-offer{display:grid;gap:8px;padding:12px;border-radius:14px;border:1.5px solid var(--teal)}.tu-gd{border:1.5px solid var(--line);border-radius:var(--r);padding:4px 12px;background:var(--surface)}.tu-gd[open]{padding-bottom:12px}.tu-gd summary{cursor:pointer;padding:8px 0;min-height:44px}.tu-gd summary span{display:inline-grid}.tu-gd summary small{color:var(--muted);font-size:12.5px}.tu-gd[open]{display:grid;gap:10px}.tu-gd .card{box-shadow:none;padding:0;background:transparent}.tu-pause{position:fixed;inset:0;z-index:60;background:rgba(15,23,39,.6);display:grid;place-items:center;padding:24px;-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}.tu-pause .card{max-width:420px;width:100%}.tu-pause .btn{width:100%}.tu-link{background:none;border:0;padding:10px 6px;min-height:40px;color:var(--teal);font:inherit;text-decoration:underline}.tu-c{text-align:center;margin-top:4px!important}.tu-top>*{flex-shrink:0}.tu-top .tu-ttl{flex:1 1 0;min-width:0}.tu-who,.tu-lv,.tu-opts,.tu-dlg,.tu-voc,.tu-today,.tu-skills,.tu-fixes,.tu-list,.tu-msgs,.tu-dock,.tu-field,.tu-offer,.tu-fb{grid-template-columns:minmax(0,1fr)}.tu-ln,.tu-b{overflow-wrap:anywhere}.tu-tab{table-layout:fixed}.tu-h2{overflow-wrap:break-word}.tu-sub.long{font-size:13px;line-height:1.3;padding:6px 10px}.tu-sub.long small{font-size:12px}.tu-sub{max-height:44%}/* ---- quiet labels: sentence case, no tracked capitals – a whole instruction in capitals is hard to read ---- */#v-tutor .eyebrow{text-transform:none;letter-spacing:0;font-size:14px;font-weight:600;color:var(--muted)}#v-tutor .btn.small{min-height:40px}.tu-meta{display:flex;justify-content:space-between;gap:10px;font-size:14px;font-weight:600;color:var(--muted)}/* ---- screens that are lists or forms: Lena takes less room ---- */.tu[data-screen=gram] .tu-stage,.tu[data-screen=words] .tu-stage,.tu[data-screen=write] .tu-stage,.tu[data-screen=place] .tu-stage{height:min(24vh,200px);min-height:150px}/* ---- small phones ---- */@media (max-height:620px){.tu-stage{height:min(30vh,200px);min-height:150px}.tu[data-screen=lesson] .tu-stage,.tu[data-screen=talk] .tu-stage{height:min(26vh,170px);min-height:130px}#v-tutor .tu.typing .tu-stage{height:96px;min-height:96px}}@media (max-width:340px){.tu-modes{grid-template-columns:repeat(2,minmax(0,1fr))}.tu-sk{grid-template-columns:84px 1fr 40px}.tu-h1{font-size:23px}.tu-qt{font-size:18px}}/* ---- tablets, computers and phones held sideways: Lena stands beside the work instead of above it ---- */@media (min-width:700px),(orientation:landscape) and (max-height:520px) and (min-width:560px){ #v-tutor .tu{grid-template-columns:minmax(190px,34%) minmax(0,1fr);grid-template-areas:\"top top\" \"stage prog\" \"stage body\";grid-template-rows:auto auto 1fr;column-gap:16px;align-items:start} .tu-top{grid-area:top}.tu-prog{grid-area:prog}.tu-body{grid-area:body}.tu-prog[hidden]+.tu-body{margin-top:-12px} #v-tutor .tu .tu-stage,#v-tutor .tu.typing .tu-stage{grid-area:stage;position:sticky;top:0;width:100%;height:auto;min-height:0;aspect-ratio:4/5;max-height:calc(100dvh - 210px)}}/* where there is room below her (tablets, computers), what Lena says stands under the picture instead of over it */@media (min-width:700px) and (min-height:600px){ #v-tutor .tu .tu-stage{overflow:visible;box-shadow:none;background:none} .tu-stage canvas,.tu-still{border-radius:var(--r)}.tu-stage .tu-still{box-shadow:var(--shadow);background:#b9bab6} .tu-stage .tu-sub,.tu-stage .tu-sub.long{top:calc(100% + 10px);bottom:auto;left:0;right:0;max-height:none;overflow:visible;background:var(--surface);color:var(--ink);box-shadow:var(--shadow);font-size:16px;line-height:1.4;padding:12px 14px;-webkit-backdrop-filter:none;backdrop-filter:none} .tu-stage .tu-sub small,.tu-stage .tu-sub.long small{opacity:1;color:var(--muted);font-size:13.5px}}@media (prefers-reduced-motion:reduce){.tu-stage{transition:none}.tu-dot i,.tu-spin,.tu-mic.on{animation-duration:2.5s}}/* ---- Lena or Leo ---- */.tu-tsec{display:grid;gap:8px;margin-top:6px}.tu-tpick{display:flex;gap:10px}.tu-tp{flex:1 1 0;min-width:0;display:flex;align-items:center;gap:10px;padding:6px 14px 6px 6px;min-height:60px;border:2px solid var(--line);border-radius:999px;background:var(--surface);color:var(--ink);font-family:var(--display);font-size:17px;text-align:left}.tu-tp img{flex:none;width:48px;height:48px;border-radius:50%;object-fit:cover;object-position:50% 30%;background:#b9bab6}.tu-tp.on{border-color:var(--teal);background:color-mix(in srgb,var(--teal) 10%,var(--surface))}/* ================= phones: every exercise on one screen (see fit() in 03-ui.js) ================= */.tu-side{display:none}#v-tutor .tu.one{position:fixed;z-index:45;left:0;right:0;top:var(--vt,0px);height:var(--vh,100dvh);display:flex;flex-direction:column;gap:10px;background:var(--bg);overflow:hidden;--pic:96px; padding:max(8px,env(safe-area-inset-top,0px)) max(14px,env(safe-area-inset-right,0px)) max(8px,env(safe-area-inset-bottom,0px)) max(14px,env(safe-area-inset-left,0px))}.tu.one>*{flex:none}.tu.one .tu-top{order:1}.tu.one .tu-prog{order:2}.tu.one .tu-stage{order:3}#v-tutor .tu.one .tu-body{order:4;display:flex;flex-direction:column;flex:1 1 0;min-height:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;max-width:none;margin:0 -14px;padding:2px 14px 4px;gap:10px;scroll-padding:6px 0 74px}#v-tutor .tu.one .tu-stage{position:relative;top:auto;height:var(--pic);min-height:0;overflow:visible;background:none;box-shadow:none;border-radius:0;transition:none}.tu.one .tu-stage canvas,.tu.one .tu-still,.tu.one .tu-stage::after{inset:0 auto 0 0;width:var(--pic);height:var(--pic);border-radius:24px}.tu.one .tu-still{background:#b9bab6;object-position:50% 12%}.tu.one .tu-dot{top:auto;bottom:6px;left:calc(var(--pic)/2);transform:translateX(-50%);padding:5px 7px}.tu.one .tu-vload{top:auto;bottom:0;right:0;font-size:11px;padding:3px 8px}.tu.one .tu-side{display:flex;position:absolute;left:calc(var(--pic) + 12px);right:0;top:0;height:22px;align-items:center;gap:10px}.tu.one .tu-side b{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tu.one .tu-side span{flex:none}#v-tutor .tu.one .tu-body>.tu-count{display:none}#v-tutor .tu.one .tu-sub,#v-tutor .tu.one .tu-sub.long{left:calc(var(--pic) + 12px);right:0;top:26px;bottom:auto;max-height:64px;background:var(--surface);color:var(--ink);border:1.5px solid var(--line);border-radius:5px 16px 16px 16px;padding:6px 11px;font-size:15px;line-height:1.3;-webkit-backdrop-filter:none;backdrop-filter:none}#v-tutor .tu.one .tu-sub.long{font-size:14px;line-height:1.28}.tu.one .tu-sub small{color:var(--muted);opacity:1}.tu.one .card{box-shadow:none}.tu.one .card.tu-q,.tu.one .card.tu-gr,.tu.one .card.tu-corr{padding:14px}/* the button that leads on: always at the lower edge of what can be seen */.tu.one .tu-act{position:sticky;bottom:-4px;z-index:3;padding:8px 0 4px;margin-bottom:-4px;background:var(--bg)}.tu.one .card .tu-act{bottom:-4px;background:var(--surface)}.tu.one .btn.tu-act{padding:12px 18px;margin:0;bottom:4px;background:var(--accent);box-shadow:0 0 0 8px var(--bg)}.tu.one .card .btn.tu-act{box-shadow:none}.tu.one .tu-fb{position:sticky;bottom:0;z-index:4;box-shadow:0 -6px 18px rgba(20,28,38,.10);max-height:100%;overflow:auto}.tu.one .tu-fb.ok{background:color-mix(in srgb,var(--tu-ok) 10%,var(--surface))}.tu.one .tu-fb.no{background:color-mix(in srgb,var(--tu-no) 8%,var(--surface))}.tu.one .tu-body>*{flex:none;width:100%}.tu.one .tu-body>.muted,.tu.one .tu-body>.row{width:auto}.tu.one .tu-act .btn.primary{flex:1 1 auto}.tu.one .tu-act #tuWc{flex:1 0 100%}.tu.one .tu-microw.tu-act .btn{flex:none}.tu.one .tu-body>.tu-fb,.tu.one .tu-body>.tu-act{margin-top:auto}.tu.one .tu-body>.row.tu-act{width:100%}.tu.one .tu-body>.row.tu-act>.btn{flex:1 1 auto}.tu.one .tu-body>.row.tu-act>.btn.primary{flex:1 0 100%}/* answered: what can no longer be used makes room for the explanation */.tu.one.told #tuItem :is(#tuCheck,#tuOwn,#tuHw,#tuHb,#tuMicA,.tu-keys){display:none}.tu.one .tu-big~p{text-align:center}/* a conversation: the lines above, writing and speaking at the lower edge */.tu.one .tu-dock{margin-top:auto;bottom:-4px;padding:8px 0 6px;margin-bottom:-4px}.tu.one[data-screen] .tu-msgs{min-height:0}/* speaking and listening with room to spare: the picture is large, the words stand under it */#v-tutor .tu.one.roomy{--pic:min(25vh,220px)}.tu.one.roomy .tu-stage canvas,.tu.one.roomy .tu-still,.tu.one.roomy .tu-stage::after{width:100%;border-radius:var(--r)}.tu.one.roomy .tu-still{object-position:50% 18%}.tu.one.roomy .tu-side{left:12px;top:8px;right:auto;max-width:calc(100% - 24px);height:26px;padding:0 11px;border-radius:99px;background:rgba(20,28,38,.6);z-index:2}.tu.one.roomy .tu-side b,.tu.one.roomy .tu-side span{color:#fff;font-size:13.5px}#v-tutor .tu.one.roomy .tu-sub,#v-tutor .tu.one.roomy .tu-sub.long{left:8px;right:8px;top:auto;bottom:8px;max-height:46%;border:0;border-radius:14px;background:rgba(20,28,38,.74);color:#fff}.tu.one.roomy .tu-sub small{color:#fff;opacity:.82}.tu.one.roomy .tu-dot{left:10px;top:42px;bottom:auto;transform:none}/* closer together, step by step */#v-tutor .tu.one.d1{gap:8px;--pic:84px}#v-tutor .tu.one.d1 .tu-body{gap:8px}.tu.one.d1 .card.tu-q,.tu.one.d1 .card.tu-gr,.tu.one.d1 .card.tu-corr{padding:12px;gap:9px}.tu.one.d1 .tu-v{padding:7px 12px}.tu.one.d1 .tu-voc,.tu.one.d1 .tu-dlg{gap:6px}.tu.one.d1 .tu-ln{padding:6px 12px;gap:0}.tu.one.d1 .tu-tab th,.tu.one.d1 .tu-tab td{padding:5px 8px}.tu.one.d1 .tu-ex{padding:7px 11px}.tu.one.d1 .tu-fb{padding:11px 13px;gap:4px}#v-tutor .tu.one.d1 .tu-sub,#v-tutor .tu.one.d1 .tu-sub.long{font-size:13.5px;line-height:1.25;padding:4px 10px;top:23px;max-height:58px}.tu.one.d1 .tu-side{height:20px}.tu.one.d1 textarea{height:104px}#v-tutor .tu.one.d2{--pic:64px;gap:6px}#v-tutor .tu.one.d2 .tu-body{gap:7px}.tu.one.d2 .tu-qt{font-size:17px;line-height:1.32}.tu.one.d2 .tu-big{font-size:20px}#v-tutor .tu.one.d2 .opt{padding:9px 13px}.tu.one.d2 .card.tu-q,.tu.one.d2 .card.tu-gr,.tu.one.d2 .card.tu-corr{padding:10px 12px;gap:7px}.tu.one.d2 .tu-field input,.tu.one.d2 .tu-field textarea{padding:9px 12px}.tu.one.d2 textarea{height:84px}.tu.one.d2 .tu-chip{padding:6px 11px}.tu.one.d2 .btn{min-height:42px;padding-block:8px}.tu.one.d2 .tu-v{padding:5px 11px;font-size:15px}.tu.one.d2 .tu-v small{font-size:13px}.tu.one.d2 .tu-ln{font-size:15.5px;padding:5px 11px}.tu.one.d2 .tu-gr>p,.tu.one.d2 .tu-corr>p{font-size:15px;line-height:1.38}.tu.one.d2 .tu-ex,.tu.one.d2 .tu-tab{font-size:15px}.tu.one.d2 .tu-h2{font-size:19px}.tu.one.d2 .tu-stage canvas,.tu.one.d2 .tu-still,.tu.one.d2 .tu-stage::after{border-radius:18px}/* building blocks and word cards beside a text field: one row that can be pushed sideways */.tu.one.d3 #tuBl .tu-pool,.tu.one.kb #tuBl .tu-pool,.tu.one.kb #tuWp{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin-right:-12px;padding-right:12px}.tu.one.d3 #tuBl .tu-chip,.tu.one.kb #tuBl .tu-chip,.tu.one.kb #tuWp .tu-chip{flex:none;white-space:nowrap;max-width:none}.tu.one.d3 textarea{height:72px}.tu.one.d3 .tu-voc{gap:4px}.tu.one.d3 .tu-v{padding:3px 11px}/* the keyboard is open: only the task, the field and the button */#v-tutor .tu.one.kb{--pic:52px;padding-bottom:4px;gap:6px}#v-tutor .tu.one.kb .tu-top,#v-tutor .tu.one.kb .tu-prog{display:none}#v-tutor .tu.one.kb .tu-stage{height:var(--pic);min-height:0}.tu.one.kb .tu-stage canvas,.tu.one.kb .tu-still,.tu.one.kb .tu-stage::after{border-radius:16px}#v-tutor .tu.one.kb .tu-sub,#v-tutor .tu.one.kb .tu-sub.long{font-size:13.5px;line-height:1.2;padding:4px 10px;top:20px;max-height:28px;overflow:hidden}.tu.one.kb .tu-side{height:18px;font-size:13px}.tu.one.kb textarea{height:92px}.tu.one.kb.d2 textarea{height:76px}.tu.one.kb.d3 textarea{height:60px}#v-tutor .tu.one.kb.d3 .tu-stage{display:none}.tu.one.kb.d3 #tuBl>p{display:none}.tu.one.kb .tu-scene,.tu.one.kb.d1 .tu-dock>.row{display:none}.tu.one.kb.chat .tu-sub{display:none}#v-tutor .tu.one.kb.chat{--pic:40px}.tu.one.kb.chat .tu-side{top:10px}.tu.one.kb .tu-act #tuWc{flex:0 1 auto}.tu.one.kb.d3 #tuSk{display:none}.tu.one.d3 .tu-v{padding:2px 11px;line-height:1.22}.tu.one.d3 .btn.tu-act{padding-block:9px}.tu.one.d2 .tu-act .btn{font-size:15px;padding-inline:10px}.tu.one.kb.d3 .card.tu-q{padding:7px 12px;gap:5px}.tu.one.kb.d3 .tu-act{padding:4px 0 2px}#v-tutor .tu.one.d2 .tu-sub,#v-tutor .tu.one.d2 .tu-sub.long{max-height:41px}#v-tutor .tu.one.d3{--pic:52px}#v-tutor .tu.one.d3 .tu-sub,#v-tutor .tu.one.d3 .tu-sub.long{font-size:13px;line-height:1.2;top:17px;max-height:35px;padding:2px 9px}.tu.one.d3 .tu-side{height:16px;font-size:13px}";document.head.appendChild(s)})();
/* ===== PokeLearn-Sprachtutorin «Lena» =====
   A language course with a tutor you talk to. Built on what second-language research agrees on:
   – understandable input just above the learner's level, heard before it is read (Krashen; listening first)
   – noticing one structure per lesson, explained briefly and contrasted with the learner's own language (Schmidt; Norris & Ortega)
   – retrieval and spaced repetition instead of re-reading (Roediger & Karpicke; Leitner intervals)
   – mixed practice with immediate, explained feedback (interleaving, Rohrer; corrective feedback, Lyster & Ranta)
   – speaking in a real task with a partner who recasts errors gently (Swain's output hypothesis; Long's interaction hypothesis; task-based teaching, Ellis)
   – motivation: own goals, visible progress, praise for effort and strategy, no shaming for errors (Deci & Ryan; Dweck)
   Levels follow the Common European Framework (A1–B2). Every course has its own language pair, level and progress.
   This file holds every fixed text of the tutor: the four languages stand side by side, so a translation can never be missing. */
(function(){
"use strict";
if(window.TUTOR)return;
const LANGS=["de","fr","pt","en"];
// language names as each learner calls them
const LN={de:{de:"Deutsch",fr:"Französisch",pt:"Portugiesisch",en:"Englisch"},fr:{de:"allemand",fr:"français",pt:"portugais",en:"anglais"},pt:{de:"alemão",fr:"francês",pt:"português",en:"inglês"},en:{de:"German",fr:"French",pt:"Portuguese",en:"English"}};
const LNEN={de:"German",fr:"French",pt:"Portuguese",en:"English"};
const VARIANTS={pt:[["pt","Portugal"],["br","Brasil"]],en:[["gb","UK"],["us","USA"]],de:[["ch","Schweiz"],["de","Deutschland"]],fr:[["fr","France"],["ch","Suisse"]]};
const VARN={pt:{pt:"European Portuguese (Portugal)",br:"Brazilian Portuguese"},en:{gb:"British English",us:"American English"},de:{ch:"Standard German as written in Switzerland (ss instead of ß)",de:"Standard German (Germany)"},fr:{fr:"French (France)",ch:"French as used in Switzerland (septante, nonante, huitante accepted)"}};
const SRCODE={de:{ch:"de-DE",de:"de-DE"},fr:{fr:"fr-FR",ch:"fr-FR"},pt:{pt:"pt-PT",br:"pt-BR"},en:{gb:"en-GB",us:"en-US"}};
const LEVELS=["A1","A2","B1","B2"];
/* ---- the texts on the screen, in the learner's own language: [de, fr, pt, en]. Counted things have two forms: [one, several].
   A text that depends on the tutor has a form for the woman and for the man: {f, m}; {T} stands for the tutor's name. ---- */
const T={
 tutor:["Sprachen lernen",
  "Apprendre une langue",
  "Aprender línguas",
  "Learn a language"],
 who:["Was willst du heute lernen?",
  "Que veux-tu apprendre aujourd'hui\u00a0?",
  "O que queres aprender hoje?",
  "What do you want to learn today?"],
 whoSub:["Für jede Sprache gibt es einen eigenen Kurs mit eigenem Niveau und Fortschritt.",
  "Chaque langue a son propre cours, avec son niveau et ses progrès.",
  "Cada língua tem o seu próprio curso, com o seu nível e progresso.",
  "Every language has its own course, with its own level and progress."],
 addP:["Weitere Sprache lernen",
  "Apprendre une autre langue",
  "Aprender outra língua",
  "Learn another language"],
 setupT:["Was willst du lernen?",
  "Que veux-tu apprendre\u00a0?",
  "O que queres aprender?",
  "What do you want to learn?"],
 name:["Name",
  "Prénom",
  "Nome",
  "Name"],
 iSpeak:["Ich spreche",
  "Je parle",
  "Eu falo",
  "I speak"],
 iLearn:["Ich möchte lernen",
  "Je veux apprendre",
  "Quero aprender",
  "I want to learn"],
 variant:["Variante",
  "Variante",
  "Variante",
  "Variant"],
 myLevel:["Mein Niveau",
  "Mon niveau",
  "O meu nível",
  "My level"],
 lv:[["Ich fange neu an", "Ich kenne ein paar Wörter und Sätze", "Ich schaffe einfache Gespräche", "Ich komme im Alltag gut zurecht", "Ich spreche fliessend und will feilen"],
  ["Je débute", "Je connais quelques mots et phrases", "Je me débrouille dans des conversations simples", "Je me sens à l'aise au quotidien", "Je parle couramment et je veux me perfectionner"],
  ["Sou principiante", "Conheço algumas palavras e frases", "Consigo ter conversas simples", "Consigo comunicar bem no dia a dia", "Falo fluentemente e quero aperfeiçoar"],
  ["I'm starting from zero", "I know a few words and phrases", "I can manage simple conversations", "I get by well in everyday life", "I'm fluent and want to polish"]],
 lvTag:[["A1 · Start", "A1", "A2", "B1", "B2"],
  ["A1 · début", "A1", "A2", "B1", "B2"],
  ["A1 · início", "A1", "A2", "B1", "B2"],
  ["A1 · start", "A1", "A2", "B1", "B2"]],
 kid:["Kurs für ein Kind",
  "Cours pour un enfant",
  "Curso para uma criança",
  "Course for a child"],
 kidSub:["Kürzere Lektionen, kindgerechte Themen, Belohnung fürs Sparziel",
  "Leçons plus courtes, thèmes adaptés, récompense pour la tirelire",
  "Lições mais curtas, temas adequados, recompensa para o mealheiro",
  "Shorter lessons, child-friendly topics, reward for the savings goal"],
 why:["Wofür lernst du?",
  "Pourquoi apprends-tu\u00a0?",
  "Para que aprendes?",
  "Why are you learning?"],
 whyOpts:[["Reisen", "Schule", "Arbeit", "Familie und Freunde", "Aus Freude"],
  ["Voyages", "École", "Travail", "Famille et amis", "Pour le plaisir"],
  ["Viagens", "Escola", "Trabalho", "Família e amigos", "Por gosto"],
  ["Travel", "School", "Work", "Family and friends", "For fun"]],
 interests:["Was interessiert dich? (freiwillig)",
  "Qu'est-ce qui t'intéresse\u00a0? (facultatif)",
  "O que te interessa? (opcional)",
  "What are you interested in? (optional)"],
 interestsPh:["z. B. Fussball, Kochen, Pokémon, Technik",
  "p. ex. football, cuisine, Pokémon, technique",
  "p. ex. futebol, cozinha, Pokémon, tecnologia",
  "e.g. football, cooking, Pokémon, technology"],
 perDay:["Wie lange pro Tag?",
  "Combien de temps par jour\u00a0?",
  "Quanto tempo por dia?",
  "How long per day?"],
 min:["Min.",
  "min",
  "min",
  "min"],
 save:["Speichern",
  "Enregistrer",
  "Guardar",
  "Save"],
 cancel:["Abbrechen",
  "Annuler",
  "Cancelar",
  "Cancel"],
 del:["Kurs löschen",
  "Supprimer le cours",
  "Apagar curso",
  "Delete course"],
 delQ:["Diesen Kurs mit seinem ganzen Fortschritt löschen?",
  "Supprimer ce cours et tous ses progrès\u00a0?",
  "Apagar este curso e todo o seu progresso?",
  "Delete this course and all its progress?"],
 today:["Heutige Lektion",
  "Leçon du jour",
  "Lição de hoje",
  "Today's lesson"],
 startLesson:["Lektion starten",
  "Commencer la leçon",
  "Começar a lição",
  "Start lesson"],
 again:["Nochmals üben",
  "Refaire",
  "Praticar outra vez",
  "Practise again"],
 prep:["{T} bereitet deine Lektion vor …",
  "{T} prépare ta leçon…",
  {"f": "A {T} está a preparar a tua lição…", "m": "O {T} está a preparar a tua lição…"},
  "{T} is preparing your lesson…"],
 prepSub:["Du kannst anfangen, sobald der erste Teil geschrieben und geprüft ist. Der Rest entsteht, während du lernst.",
  "Tu peux commencer dès que la première partie est écrite et vérifiée. Le reste se prépare pendant que tu apprends.",
  "Podes começar assim que a primeira parte estiver escrita e verificada. O resto é preparado enquanto aprendes.",
  "You can start as soon as the first part is written and checked. The rest is prepared while you learn."],
 prepPart:["Der nächste Teil ist gleich fertig …",
  "La suite est bientôt prête…",
  "A próxima parte está quase pronta…",
  "The next part is almost ready…"],
 takeReady:["Fertige Lektion nehmen",
  "Prendre une leçon toute prête",
  "Usar uma lição pronta",
  "Take a ready-made lesson"],
 prepFail:["Die Lektion konnte nicht vorbereitet werden.",
  "La leçon n'a pas pu être préparée.",
  "Não foi possível preparar a lição.",
  "The lesson could not be prepared."],
 retry:["Nochmals versuchen",
  "Réessayer",
  "Tentar de novo",
  "Try again"],
 needKey:["Für den Sprachkurs braucht es den Claude-Schlüssel. Die Eltern tragen ihn unter «Eltern › Claude» ein.",
  "Le cours de langue a besoin de la clé Claude. Les parents la saisissent sous «\u00a0Eltern › Claude\u00a0».",
  "O curso de línguas precisa da chave Claude. Os pais introduzem-na em «Eltern › Claude».",
  "The language course needs the Claude key. Parents enter it under “Eltern › Claude”."],
 freeTalk:["Frei sprechen",
  "Conversation libre",
  "Conversa livre",
  "Free conversation"],
 freeSub:[{"f": "Unterhalte dich mit {T} über ein Thema deiner Wahl. Sie passt sich deinem Niveau an.", "m": "Unterhalte dich mit {T} über ein Thema deiner Wahl. Er passt sich deinem Niveau an."},
  {"f": "Parle avec {T} d'un sujet de ton choix. Elle s'adapte à ton niveau.", "m": "Parle avec {T} d'un sujet de ton choix. Il s'adapte à ton niveau."},
  {"f": "Fala com a {T} sobre um tema à tua escolha. Ela adapta-se ao teu nível.", "m": "Fala com o {T} sobre um tema à tua escolha. Ele adapta-se ao teu nível."},
  {"f": "Talk with {T} about a topic of your choice. She adapts to your level.", "m": "Talk with {T} about a topic of your choice. He adapts to your level."}],
 topics:[["Mein Tag", "Familie und Freunde", "Essen", "Hobbys", "Reisen", "Schule und Arbeit", "Überrasch mich"],
  ["Ma journée", "Famille et amis", "La nourriture", "Loisirs", "Voyages", "École et travail", "Surprends-moi"],
  ["O meu dia", "Família e amigos", "Comida", "Passatempos", "Viagens", "Escola e trabalho", "Surpreende-me"],
  ["My day", "Family and friends", "Food", "Hobbies", "Travel", "School and work", "Surprise me"]],
 review:["Wörter wiederholen",
  "Réviser les mots",
  "Rever palavras",
  "Review words"],
 noDue:["Heute ist nichts fällig. Gut gemacht!",
  "Rien à revoir aujourd'hui. Bravo\u00a0!",
  "Hoje não há nada para rever. Muito bem!",
  "Nothing is due today. Well done!"],
 level:["Niveau",
  "Niveau",
  "Nível",
  "Level"],
 switchP:["Andere Sprache",
  "Autre langue",
  "Outra língua",
  "Other language"],
 edit:["Kurs anpassen",
  "Modifier le cours",
  "Editar curso",
  "Edit course"],
 stepWarm:["Aufwärmen",
  "Échauffement",
  "Aquecimento",
  "Warm-up"],
 stepListen:["Zuhören",
  "Écouter",
  "Ouvir",
  "Listen"],
 stepCheck:["Verstanden?",
  "Compris\u00a0?",
  "Percebeste?",
  "Understood?"],
 stepWords:["Wörter",
  "Vocabulaire",
  "Vocabulário",
  "Words"],
 stepGrammar:["So funktioniert es",
  "Comment ça marche",
  "Como funciona",
  "How it works"],
 stepPractice:["Üben",
  "Exercices",
  "Praticar",
  "Practise"],
 stepShadow:["Nachsprechen",
  "Répéter",
  "Repetir",
  "Repeat"],
 goal:["Nach dieser Lektion kannst du",
  "Après cette leçon, tu sais",
  "Depois desta lição consegues",
  "After this lesson you can"],
 listenFirst:["Hör zuerst nur zu. Der Text kommt danach.",
  "Écoute d'abord. Le texte vient après.",
  "Primeiro ouve. O texto vem depois.",
  "Just listen first. The text comes afterwards."],
 play:["Anhören",
  "Écouter",
  "Ouvir",
  "Listen"],
 replay:["Nochmals hören",
  "Réécouter",
  "Ouvir outra vez",
  "Listen again"],
 showText:["Text zeigen",
  "Afficher le texte",
  "Mostrar o texto",
  "Show text"],
 showTr:["Übersetzung zeigen",
  "Afficher la traduction",
  "Mostrar a tradução",
  "Show translation"],
 hideTr:["Übersetzung verstecken",
  "Masquer la traduction",
  "Esconder a tradução",
  "Hide translation"],
 next:["Weiter",
  "Continuer",
  "Continuar",
  "Continue"],
 check:["Prüfen",
  "Vérifier",
  "Verificar",
  "Check"],
 skip:["Überspringen",
  "Passer",
  "Saltar",
  "Skip"],
 right:[["Richtig!", "Genau.", "Sehr gut!", "Stimmt."],
  ["Correct\u00a0!", "Exactement.", "Très bien\u00a0!", "C'est ça."],
  ["Certo!", "Exatamente.", "Muito bem!", "Isso mesmo."],
  ["Correct!", "Exactly.", "Very good!", "That's right."]],
 almost:["Fast.",
  "Presque.",
  "Quase.",
  "Almost."],
 solution:["Richtig ist",
  "La bonne réponse",
  "O correto é",
  "The correct answer is"],
 typeHere:["Antwort eintippen",
  "Écris ta réponse",
  "Escreve a resposta",
  "Type your answer"],
 tapWords:["Tippe die Wörter in der richtigen Reihenfolge an.",
  "Touche les mots dans le bon ordre.",
  "Toca nas palavras pela ordem certa.",
  "Tap the words in the right order."],
 notAll:["Nicht alle Wörter gehören dazu.",
  "Tous les mots n'en font pas partie.",
  "Nem todas as palavras fazem parte.",
  "Not every word belongs to it."],
 ownWrite:["Selbst schreiben",
  "Écrire moi-même",
  "Prefiro escrever",
  "Type it myself"],
 showWords:["Wörter zeigen",
  "Montrer les mots",
  "Mostrar as palavras",
  "Show the words"],
 dictBuild:["Hör zu und baue den Satz.",
  "Écoute et construis la phrase.",
  "Ouve e constrói a frase.",
  "Listen and build the sentence."],
 blocksT:["Bausteine aus dieser Lektion – tippe sie an:",
  "Des éléments de cette leçon – touche-les\u00a0:",
  "Blocos desta lição – toca neles:",
  "Building blocks from this lesson – tap them:"],
 blocksShow:["Bausteine zeigen",
  "Montrer des éléments",
  "Mostrar blocos",
  "Show building blocks"],
 say:["Sprich",
  "Parle",
  "Fala",
  "Speak"],
 shadowT:["Hör zu und sprich nach.",
  "Écoute et répète.",
  "Ouve e repete.",
  "Listen and repeat."],
 speakNow:["Ich höre zu …",
  "Je t'écoute…",
  "Estou a ouvir…",
  "I'm listening…"],
 micWait:["Einen Moment …",
  "Un instant…",
  "Um momento…",
  "One moment…"],
 hearLoad:["Die Spracherkennung wird geladen … {n} % (nur beim ersten Mal). Du kannst schon sprechen.",
  "La reconnaissance vocale se charge… {n}\u00a0% (la première fois seulement). Tu peux déjà parler.",
  "O reconhecimento de voz está a carregar… {n}% (só da primeira vez). Já podes falar.",
  "Speech recognition is loading… {n}% (only the first time). You can already speak."],
 recNow:["Die natürliche Stimme wird noch aufgenommen ({n} %). Du kannst schon anfangen.",
  "La voix naturelle est encore en cours d'enregistrement ({n}\u00a0%). Tu peux déjà commencer.",
  "A voz natural ainda está a ser gravada ({n}%). Já podes começar.",
  "The natural voice is still being recorded ({n}%). You can already start."],
 speakOn:["Ich höre zu … Tippe nochmals aufs Mikrofon, wenn du fertig bist.",
  "Je t'écoute… Touche encore le micro quand tu as fini.",
  "Estou a ouvir… Toca outra vez no microfone quando acabares.",
  "I'm listening… Tap the microphone again when you are done."],
 tapMic:["Tippe auf das Mikrofon und sprich.",
  "Touche le micro et parle.",
  "Toca no microfone e fala.",
  "Tap the microphone and speak."],
 heard:["Ich habe gehört",
  "J'ai entendu",
  "Ouvi",
  "I heard"],
 noMic:["Das Mikrofon ist hier nicht verfügbar. Du kannst tippen.",
  "Le micro n'est pas disponible ici. Tu peux écrire.",
  "O microfone não está disponível aqui. Podes escrever.",
  "The microphone is not available here. You can type."],
 micAgain:["Das Mikrofon hat nicht reagiert. Tippe es noch einmal an.",
  "Le micro n'a pas réagi. Touche-le encore une fois.",
  "O microfone não respondeu. Toca nele outra vez.",
  "The microphone did not respond. Tap it again."],
 micDenied:["Das Mikrofon ist gesperrt. Erlaube es in den Einstellungen des Browsers – oder tippe.",
  "Le micro est bloqué. Autorise-le dans les réglages du navigateur – ou écris.",
  "O microfone está bloqueado. Autoriza-o nas definições do navegador – ou escreve.",
  "The microphone is blocked. Allow it in the browser settings – or type."],
 goodPron:["Gut verständlich!",
  "Très compréhensible\u00a0!",
  "Percebe-se muito bem!",
  "Easy to understand!"],
 okPron:["Fast alles verstanden.",
  "Presque tout compris.",
  "Percebi quase tudo.",
  "Understood almost everything."],
 weakPron:["Noch nicht ganz. Hör nochmals zu und sprich langsam.",
  "Pas encore. Réécoute et parle lentement.",
  "Ainda não. Ouve outra vez e fala devagar.",
  "Not quite yet. Listen again and speak slowly."],
 roleT:["Jetzt sprichst du",
  "À toi de parler",
  "Agora falas tu",
  "Now you speak"],
 yourGoals:["Deine Aufgabe",
  "Ta mission",
  "A tua tarefa",
  "Your task"],
 useful:["Nützliche Sätze",
  "Phrases utiles",
  "Frases úteis",
  "Useful phrases"],
 helpMe:["Hilf mir",
  "Aide-moi",
  "Ajuda-me",
  "Help me"],
 hintIs:["Du könntest sagen",
  "Tu pourrais dire",
  "Podias dizer",
  "You could say"],
 finish:["Gespräch beenden",
  "Terminer la conversation",
  "Terminar a conversa",
  "End conversation"],
 thinking:["{T} überlegt …",
  "{T} réfléchit…",
  {"f": "A {T} está a pensar…", "m": "O {T} está a pensar…"},
  "{T} is thinking…"],
 better:["Besser",
  "Mieux",
  "Melhor",
  "Better"],
 writeMsg:["Schreiben …",
  "Écrire…",
  "Escrever…",
  "Type…"],
 send:["Senden",
  "Envoyer",
  "Enviar",
  "Send"],
 feedback:["Rückmeldung von {T}",
  "Le retour de {T}",
  {"f": "O comentário da {T}", "m": "O comentário do {T}"},
  "{T}'s feedback"],
 strong:["Das war stark",
  "Ce qui était bien",
  "O que correu bem",
  "What went well"],
 focus:["Darauf achten wir",
  "À travailler",
  "Vamos ter atenção a",
  "What to work on"],
 newWords:["Neu für dich",
  "Nouveau pour toi",
  "Novo para ti",
  "New for you"],
 done:["Lektion geschafft!",
  "Leçon terminée\u00a0!",
  "Lição concluída!",
  "Lesson complete!"],
 score:["richtig beim ersten Versuch",
  "bonnes réponses du premier coup",
  "certas à primeira",
  "right first time"],
 earned:["fürs Sparziel",
  "pour la tirelire",
  "para o mealheiro",
  "for the savings goal"],
 nextReady:["Die nächste Lektion wird schon vorbereitet.",
  "La prochaine leçon se prépare déjà.",
  "A próxima lição já está a ser preparada.",
  "The next lesson is already being prepared."],
 home:["Zur Übersicht",
  "Retour à l'aperçu",
  "Voltar ao início",
  "Back to overview"],
 levelUp:["Du bist bereit für {lv}!",
  "Tu passes au niveau {lv}\u00a0!",
  "Passas para o nível {lv}!",
  "You're ready for {lv}!"],
 speed:["Sprechtempo",
  "Vitesse de parole",
  "Velocidade da fala",
  "Speaking speed"],
 slow:["langsam",
  "lente",
  "lenta",
  "slow"],
 normal:["normal",
  "normale",
  "normal",
  "normal"],
 mute:["Ton aus",
  "Couper le son",
  "Sem som",
  "Sound off"],
 unmute:["Ton an",
  "Activer le son",
  "Com som",
  "Sound on"],
 loadingVoice:["Stimme wird geladen …",
  "Chargement de la voix…",
  "A carregar a voz…",
  "Loading the voice…"],
 welcome1:[{"f": "Ich bin {T}, deine Sprachtutorin.", "m": "Ich bin {T}, dein Sprachtutor."},
  {"f": "Je suis {T}, ta tutrice de langue.", "m": "Je suis {T}, ton tuteur de langue."},
  {"f": "Sou a {T}, a tua tutora de línguas.", "m": "Sou o {T}, o teu tutor de línguas."},
  "I'm {T}, your language tutor."],
 welcome2:["Wir üben jeden Tag ein paar Minuten: zuhören, verstehen, üben und vor allem sprechen.",
  "On s'entraîne quelques minutes par jour\u00a0: écouter, comprendre, pratiquer et surtout parler.",
  "Praticamos alguns minutos por dia: ouvir, compreender, praticar e sobretudo falar.",
  "We practise a few minutes a day: listening, understanding, practising and above all speaking."],
 otherLang:["Für eine weitere Sprache legst du einen neuen Kurs an.",
  "Pour une autre langue, crée un nouveau cours.",
  "Para outra língua, cria um novo curso.",
  "For another language, create a new course."],
 skN:[["Hören", "Wortschatz", "Grammatik", "Schreiben", "Sprechen"],
  ["Écoute", "Vocabulaire", "Grammaire", "Écriture", "Oral"],
  ["Ouvir", "Vocabulário", "Gramática", "Escrever", "Falar"],
  ["Listening", "Vocabulary", "Grammar", "Writing", "Speaking"]],
 placeT:["Kurze Einstufung",
  "Petit test de niveau",
  "Pequeno teste de nível",
  "Quick placement test"],
 placeSub:["{T} stellt dir ein paar Fragen, damit dein Kurs auf dem richtigen Niveau beginnt. Wenn du etwas nicht weisst, ist das völlig in Ordnung – tippe dann auf «Weiss ich nicht».",
  "{T} te pose quelques questions pour que ton cours commence au bon niveau. Si tu ne sais pas, ce n'est pas grave\u00a0: touche «\u00a0Je ne sais pas\u00a0».",
  {"f": "A {T} faz-te algumas perguntas para o curso começar no nível certo. Se não souberes, não faz mal: toca em «Não sei».", "m": "O {T} faz-te algumas perguntas para o curso começar no nível certo. Se não souberes, não faz mal: toca em «Não sei»."},
  "{T} asks you a few questions so your course starts at the right level. If you don't know something, that's fine – tap “I don't know”."],
 placeStart:["Einstufung starten",
  "Commencer le test",
  "Começar o teste",
  "Start the test"],
 placeSkip:["Ohne Einstufung beginnen",
  "Commencer sans test",
  "Começar sem teste",
  "Start without a test"],
 dontKnow:["Weiss ich nicht",
  "Je ne sais pas",
  "Não sei",
  "I don't know"],
 placePrep:["{T} bereitet die Einstufung vor und prüft sie …",
  "{T} prépare le test et le vérifie…",
  {"f": "A {T} está a preparar e a verificar o teste…", "m": "O {T} está a preparar e a verificar o teste…"},
  "{T} is preparing and checking the test…"],
 placeDone:["Dein Startniveau",
  "Ton niveau de départ",
  "O teu nível inicial",
  "Your starting level"],
 placeWhy:["{T} passt das Niveau danach laufend an: Fällt dir etwas leicht, wird es anspruchsvoller – und umgekehrt.",
  "Ensuite, {T} adapte le niveau en continu\u00a0: si c'est facile, ça devient plus exigeant – et inversement.",
  {"f": "Depois, a {T} vai ajustando o nível: se for fácil, fica mais exigente – e vice-versa.", "m": "Depois, o {T} vai ajustando o nível: se for fácil, fica mais exigente – e vice-versa."},
  "After that {T} keeps adjusting the level: if something is easy it gets more demanding – and the other way round."],
 go:["Los geht's",
  "C'est parti",
  "Vamos lá",
  "Let's go"],
 stepWrite:["Schreiben",
  "Écrire",
  "Escrever",
  "Write"],
 dictT:["Hör zu und schreib, was du hörst.",
  "Écoute et écris ce que tu entends.",
  "Ouve e escreve o que ouves.",
  "Listen and write what you hear."],
 dictLeft:[["Noch {n}-mal anhören", "Noch {n}-mal anhören"],
  ["Encore {n} écoute", "Encore {n} écoutes"],
  ["Podes ouvir mais {n} vez", "Podes ouvir mais {n} vezes"],
  ["{n} more listen", "{n} more listens"]],
 writePh:["Schreib hier …",
  "Écris ici…",
  "Escreve aqui…",
  "Write here…"],
 writeMin:["Mindestens {n} Wörter",
  "Au moins {n} mots",
  "Pelo menos {n} palavras",
  "At least {n} words"],
 writeCheck:["{T} liest deinen Text …",
  "{T} lit ton texte…",
  {"f": "A {T} está a ler o teu texto…", "m": "O {T} está a ler o teu texto…"},
  "{T} is reading your text…"],
 corrected:["So ist es richtig",
  "La version correcte",
  "A versão correta",
  "The correct version"],
 yourText:["Dein Text",
  "Ton texte",
  "O teu texto",
  "Your text"],
 noErr:["Kein Fehler – stark!",
  "Aucune faute – bravo\u00a0!",
  "Nenhum erro – muito bem!",
  "No mistakes – great!"],
 et:[{"sp": "Rechtschreibung", "gr": "Grammatik", "wo": "Wortstellung", "vo": "Wortwahl"},
  {"sp": "Orthographe", "gr": "Grammaire", "wo": "Ordre des mots", "vo": "Choix des mots"},
  {"sp": "Ortografia", "gr": "Gramática", "wo": "Ordem das palavras", "vo": "Escolha de palavras"},
  {"sp": "Spelling", "gr": "Grammar", "wo": "Word order", "vo": "Word choice"}],
 modelAns:["Beispiel zeigen",
  "Voir un exemple",
  "Ver um exemplo",
  "Show an example"],
 nextTip:["Darauf achten",
  "À surveiller",
  "Atenção a",
  "Watch out for"],
 fixT:["In diesem Satz steckt ein Fehler. Schreib den Satz richtig.",
  "Il y a une erreur dans cette phrase. Écris la phrase correcte.",
  "Há um erro nesta frase. Escreve a frase correta.",
  "There is one mistake in this sentence. Write the sentence correctly."],
 mSpeak:["Sprechen",
  "Parler",
  "Falar",
  "Speak"],
 mWrite:["Schreiben",
  "Écrire",
  "Escrever",
  "Write"],
 mGram:["Grammatik",
  "Grammaire",
  "Gramática",
  "Grammar"],
 mWords:["Wörter",
  "Mots",
  "Palavras",
  "Words"],
 writeSub:["Schreib einen kurzen Text. {T} korrigiert ihn und erklärt jeden Fehler.",
  "Écris un petit texte. {T} le corrige et explique chaque faute.",
  {"f": "Escreve um pequeno texto. A {T} corrige-o e explica cada erro.", "m": "Escreve um pequeno texto. O {T} corrige-o e explica cada erro."},
  "Write a short text. {T} corrects it and explains every mistake."],
 gramSub:["Übe gezielt eine Regel, die du schon kennst.",
  "Entraîne-toi sur une règle que tu connais déjà.",
  "Treina uma regra que já conheces.",
  "Practise a rule you already know."],
 gramBook:["Mein Grammatik-Heft",
  "Mon cahier de grammaire",
  "O meu caderno de gramática",
  "My grammar notebook"],
 gramEmpty:["Nach deiner ersten Lektion findest du hier alle Regeln zum Nachschlagen und Üben.",
  "Après ta première leçon, tu trouveras ici toutes les règles à revoir et à pratiquer.",
  "Depois da primeira lição, encontras aqui todas as regras para rever e praticar.",
  "After your first lesson you will find all the rules here to look up and practise."],
 drill:["Üben",
  "S'exercer",
  "Praticar",
  "Practise"],
 drillPrep:["{T} stellt Übungen zusammen und prüft sie …",
  "{T} prépare des exercices et les vérifie…",
  {"f": "A {T} está a preparar e a verificar os exercícios…", "m": "O {T} está a preparar e a verificar os exercícios…"},
  "{T} is preparing and checking the exercises…"],
 easier:["{T} macht die nächste Lektion etwas leichter.",
  "{T} rend la prochaine leçon un peu plus facile.",
  {"f": "A {T} vai tornar a próxima lição um pouco mais fácil.", "m": "O {T} vai tornar a próxima lição um pouco mais fácil."},
  "{T} will make the next lesson a little easier."],
 harder:["Das fiel dir leicht – die nächste Lektion wird anspruchsvoller.",
  "C'était facile pour toi – la prochaine leçon sera plus exigeante.",
  "Foi fácil para ti – a próxima lição será mais exigente.",
  "That was easy for you – the next lesson will be more demanding."],
 repeat:["Dieses Ziel üben wir nochmals, mit einer neuen Situation.",
  "On retravaille cet objectif, dans une nouvelle situation.",
  "Vamos praticar este objetivo outra vez, numa situação nova.",
  "We'll practise this goal once more, in a new situation."],
 jumpQ:["Du lernst schneller als der Kurs. Möchtest du direkt zu {lv} wechseln?",
  "Tu apprends plus vite que le cours. Veux-tu passer directement au niveau {lv}\u00a0?",
  "Estás a aprender mais depressa do que o curso. Queres passar já para o nível {lv}?",
  "You are learning faster than the course. Would you like to move straight to {lv}?"],
 jumpYes:["Ja, wechseln",
  "Oui, passer",
  "Sim, passar",
  "Yes, move up"],
 jumpNo:["Hier weitermachen",
  "Continuer ici",
  "Continuar aqui",
  "Continue here"],
 downQ:["Dieses Niveau fordert dich im Moment sehr. Sollen wir zuerst {lv} festigen?",
  "Ce niveau est très exigeant en ce moment. On consolide d'abord le niveau {lv}\u00a0?",
  "Este nível está a ser muito exigente. Consolidamos primeiro o nível {lv}?",
  "This level is very demanding right now. Shall we consolidate {lv} first?"],
 downYes:["Ja, festigen",
  "Oui, consolider",
  "Sim, consolidar",
  "Yes, consolidate"],
 hint:["Tipp",
  "Indice",
  "Dica",
  "Hint"],
 accNote:["Achte auf die Akzente und Sonderzeichen",
  "Attention aux accents",
  "Atenção aos acentos",
  "Watch the accents and special characters"],
 judgeWait:["{T} prüft deine Antwort …",
  "{T} vérifie ta réponse…",
  {"f": "A {T} está a verificar a tua resposta…", "m": "O {T} está a verificar a tua resposta…"},
  "{T} is checking your answer…"],
 profile:["Dein Stand",
  "Où tu en es",
  "O teu progresso",
  "Your progress"],
 chooseTopic:["Wähle ein Thema",
  "Choisis un sujet",
  "Escolhe um tema",
  "Choose a topic"],
 writeTask:["Schreib über das Thema «{x}».",
  "Écris sur le sujet «\u00a0{x}\u00a0».",
  "Escreve sobre o tema «{x}».",
  "Write about the topic “{x}”."],
 wlen:[["2–3 kurze Sätze", "4–5 Sätze", "etwa 60 Wörter", "etwa 110 Wörter"],
  ["2–3 phrases courtes", "4–5 phrases", "environ 60 mots", "environ 110 mots"],
  ["2–3 frases curtas", "4–5 frases", "cerca de 60 palavras", "cerca de 110 palavras"],
  ["2–3 short sentences", "4–5 sentences", "about 60 words", "about 110 words"]],
 supportOn:["Ich helfe dir jetzt etwas mehr.",
  "Je t'aide un peu plus maintenant.",
  "Agora ajudo-te um pouco mais.",
  "I'll help you a bit more now."],
 tapHear:["Tippe ein Wort an, um es zu hören.",
  "Touche un mot pour l'entendre.",
  "Toca numa palavra para a ouvir.",
  "Tap a word to hear it."],
 meaning:["Was bedeutet das?",
  "Qu'est-ce que ça veut dire\u00a0?",
  "O que significa?",
  "What does this mean?"],
 howSay:["Wie heisst das auf {l}?",
  "Comment dit-on cela en {l}\u00a0?",
  "Como se diz isto em {l}?",
  "How do you say this in {l}?"],
 examples:["Beispiele",
  "Exemples",
  "Exemplos",
  "Examples"],
 lessonOf:["Lektion {a} von {b}",
  "Leçon {a} sur {b}",
  "Lição {a} de {b}",
  "Lesson {a} of {b}"],
 minLeft:["ca. {n} Min.",
  "env. {n} min",
  "aprox. {n} min",
  "about {n} min"],
 errNet:["Keine Verbindung zu Claude. Prüfe das Internet und versuche es nochmals.",
  "Pas de connexion avec Claude. Vérifie Internet et réessaie.",
  "Sem ligação ao Claude. Verifica a Internet e tenta outra vez.",
  "No connection to Claude. Check the internet and try again."],
 errKey:["Der Claude-Schlüssel wird nicht angenommen. Bitte unter Eltern › Claude prüfen.",
  "La clé Claude n'est pas acceptée. À vérifier sous Eltern › Claude.",
  "A chave do Claude não é aceite. Verifica em Eltern › Claude.",
  "The Claude key is not accepted. Please check it under Eltern › Claude."],
 errCredit:["Das Claude-Guthaben ist aufgebraucht. Es lässt sich in der Anthropic Console aufladen.",
  "Le crédit Claude est épuisé. Il se recharge dans la console Anthropic.",
  "O crédito do Claude acabou. Pode ser carregado na consola da Anthropic.",
  "The Claude credit is used up. It can be topped up in the Anthropic Console."],
 errBusy:["Claude ist gerade überlastet. Versuche es in einer Minute nochmals.",
  "Claude est surchargé en ce moment. Réessaie dans une minute.",
  "O Claude está sobrecarregado. Tenta outra vez daqui a um minuto.",
  "Claude is overloaded right now. Try again in a minute."],
 noHint:["Ein Tipp kommt, sobald {T} etwas gefragt hat.",
  "Une aide arrive dès que {T} a posé une question.",
  "A ajuda aparece assim que {T} fizer uma pergunta.",
  "A hint comes as soon as {T} has asked something."],
 errLoad:["Das hat gerade nicht geklappt.",
  "Ça n'a pas marché.",
  "Não funcionou desta vez.",
  "That didn't work just now."],
 back:["Zurück",
  "Retour",
  "Voltar",
  "Back"],
 pauseB:["Pause",
  "Pause",
  "Pausa",
  "Pause"],
 paused:["Lektion pausiert",
  "Leçon en pause",
  "Lição em pausa",
  "Lesson paused"],
 goOn:["Weitermachen",
  "Continuer",
  "Continuar",
  "Continue"],
 stopSave:["Für heute beenden",
  "Arrêter pour aujourd'hui",
  "Parar por hoje",
  "Stop for today"],
 stopNote:["Dein Stand ist gespeichert. Beim nächsten Mal geht es genau hier weiter.",
  "Ta progression est enregistrée. La prochaine fois, tu reprends exactement ici.",
  "O teu progresso fica guardado. Da próxima vez continuas exatamente aqui.",
  "Your progress is saved. Next time you continue exactly here."],
 contLesson:["Lektion fortsetzen",
  "Reprendre la leçon",
  "Continuar a lição",
  "Continue lesson"],
 restartL:["Von vorne beginnen",
  "Recommencer au début",
  "Recomeçar do início",
  "Start from the beginning"],
 stepOf:["Schritt {a} von {b}",
  "Étape {a} sur {b}",
  "Passo {a} de {b}",
  "Step {a} of {b}"],
 checking:["{T} prüft die Lektion noch einmal …",
  "{T} relit la leçon…",
  {"f": "A {T} está a rever a lição…", "m": "O {T} está a rever a lição…"},
  "{T} is double-checking the lesson…"],
 sayIn:["Sag es auf {l}",
  "Dis-le en {l}",
  "Diz em {l}",
  "Say it in {l}"],
 feedbackWait:["{T} fasst zusammen …",
  "{T} prépare son retour…",
  {"f": "A {T} está a preparar o comentário…", "m": "O {T} está a preparar o comentário…"},
  {"f": "{T} is preparing her feedback…", "m": "{T} is preparing his feedback…"}],
 wordsEmpty:["Nach deiner ersten Lektion findest du hier deine Wörter zum Wiederholen.",
  "Après ta première leçon, tu trouveras ici tes mots à réviser.",
  "Depois da primeira lição, encontras aqui as tuas palavras para rever.",
  "After your first lesson you will find your words here to review."],
 nLessons:[["{n} Lektion", "{n} Lektionen"],
  ["{n} leçon", "{n} leçons"],
  ["{n} lição", "{n} lições"],
  ["{n} lesson", "{n} lessons"]],
 nWords:[["{n} Wort", "{n} Wörter"],
  ["{n} mot", "{n} mots"],
  ["{n} palavra", "{n} palavras"],
  ["{n} word", "{n} words"]],
 nDays:[["{n} Tag in Folge", "{n} Tage in Folge"],
  ["{n} jour de suite", "{n} jours de suite"],
  ["{n} dia seguido", "{n} dias seguidos"],
  ["{n} day in a row", "{n} days in a row"]],
 quote:[["«", "»"],
  ["«\u00a0", "\u00a0»"],
  ["«", "»"],
  ["“", "”"]],
 alsoRight:["Auch richtig.",
  "C'est juste aussi.",
  "Também está certo.",
  "That is correct too."],
 tutorPick:["Mit wem lernst du?",
  "Avec qui apprends-tu\u00a0?",
  "Com quem queres aprender?",
  "Who do you want to learn with?"],
};
const UI={};LANGS.forEach((l,i)=>{UI[l]={};for(const k in T)UI[l][k]=T[k][i]});
/* ---- what Lena says between the steps, in each language she teaches (in the learner's own language at A1, in the new language from A2).
   Brazilian Portuguese has its own lines; the other variants share theirs. ---- */
const SAY={
 "de":{greet:"Hallo {n}! Schön, dass du da bist.",
  listen:"Hör gut zu.",
  check:"Mal sehen, was du verstanden hast.",
  words:"Das sind die wichtigen Wörter.",
  grammar:"Schau, so funktioniert das.",
  practice:"Jetzt bist du dran.",
  shadow:"Hör zu und sprich mir nach.",
  talk:"Und jetzt sprechen wir zusammen.",
  good:["Sehr gut!", "Genau so.", "Super gemacht!", "Prima!"],
  almost:["Fast. Schau nochmals.", "Noch nicht ganz."],
  again:"Versuch es nochmals.",
  bye:"Das war gute Arbeit, {n}. Bis morgen!",
  back:"Schön, dass du wieder da bist. Wir machen genau hier weiter."},
 "fr":{greet:{"f":"Bonjour {n}\u00a0! Contente de te voir.","m":"Bonjour {n}\u00a0! Content de te voir."},
  listen:"Écoute bien.",
  check:"Voyons ce que tu as compris.",
  words:"Voici les mots importants.",
  grammar:"Regarde, ça marche comme ça.",
  practice:"À toi maintenant.",
  shadow:"Écoute et répète après moi.",
  talk:"Et maintenant, on parle ensemble.",
  good:["Très bien\u00a0!", "C'est ça.", "Bravo\u00a0!", "Parfait\u00a0!"],
  almost:["Presque. Regarde encore.", "Pas tout à fait."],
  again:"Essaie encore une fois.",
  bye:"C'était du bon travail, {n}. À demain\u00a0!",
  back:{"f":"Contente de te revoir. On reprend exactement ici.","m":"Content de te revoir. On reprend exactement ici."}},
 "pt":{greet:"Olá, {n}! Que bom ver-te.",
  listen:"Ouve com atenção.",
  check:"Vamos ver o que percebeste.",
  words:"Estas são as palavras importantes.",
  grammar:"Repara, funciona assim.",
  practice:"Agora és tu.",
  shadow:"Ouve e repete comigo.",
  talk:"E agora vamos conversar.",
  good:["Muito bem!", "Isso mesmo.", "Boa!", "Perfeito!"],
  almost:["Quase. Vê outra vez.", "Ainda não."],
  again:"Tenta outra vez.",
  bye:"Bom trabalho, {n}. Até amanhã!",
  back:"Que bom ver-te de novo. Continuamos exatamente aqui."},
 "en":{greet:"Hello, {n}! Nice to see you.",
  listen:"Listen carefully.",
  check:"Let's see what you understood.",
  words:"These are the important words.",
  grammar:"Look, this is how it works.",
  practice:"Now it's your turn.",
  shadow:"Listen and repeat after me.",
  talk:"And now let's talk together.",
  good:["Very good!", "That's it.", "Well done!", "Great!"],
  almost:["Almost. Look again.", "Not quite."],
  again:"Try again.",
  bye:"That was good work, {n}. See you tomorrow!",
  back:"Good to see you again. We'll continue right here."},
 "pt-br":{greet:"Olá, {n}! Que bom te ver.",
  listen:"Escute com atenção.",
  check:"Vamos ver o que você entendeu.",
  words:"Estas são as palavras importantes.",
  grammar:"Veja, funciona assim.",
  practice:"Agora é a sua vez.",
  shadow:"Escute e repita comigo.",
  talk:"E agora vamos conversar.",
  good:["Muito bem!", "Isso mesmo.", "Boa!", "Perfeito!"],
  almost:["Quase. Veja outra vez.", "Ainda não."],
  again:"Tente outra vez.",
  bye:"Bom trabalho, {n}. Até amanhã!",
  back:"Que bom te ver de novo. Continuamos exatamente aqui."},
};
/* ---- the course: eight can-do units per level; titles [de, fr, pt, en] ---- */
const UNITS={
 A1:[
  ["Sich begrüssen und vorstellen", "Se saluer et se présenter", "Cumprimentar e apresentar-se", "Greeting and introducing yourself"],
  ["Familie und Menschen", "La famille et les gens", "A família e as pessoas", "Family and people"],
  ["Zahlen, Uhrzeit, Tagesablauf", "Les nombres, l'heure, la journée", "Números, horas, o dia a dia", "Numbers, time, daily routine"],
  ["Essen und Trinken bestellen", "Commander à manger et à boire", "Pedir comida e bebida", "Ordering food and drink"],
  ["Zu Hause und in der Stadt: Wo ist was?", "À la maison et en ville\u00a0: où est-ce\u00a0?", "Em casa e na cidade: onde fica?", "At home and in town: where is it?"],
  ["Einkaufen, Preise, Kleider", "Les achats, les prix, les vêtements", "Compras, preços, roupa", "Shopping, prices, clothes"],
  ["Freizeit und Verabredungen", "Les loisirs et les rendez-vous", "Tempos livres e combinar encontros", "Free time and making plans"],
  ["Wetter und das letzte Wochenende", "La météo et le week-end dernier", "O tempo e o fim de semana passado", "Weather and last weekend"]],
 A2:[
  ["Unterwegs: Billett, Fahrplan, Weg", "En route\u00a0: billet, horaire, chemin", "Em viagem: bilhete, horário, caminho", "Getting around: tickets, timetables, directions"],
  ["Erzählen, was passiert ist", "Raconter ce qui s'est passé", "Contar o que aconteceu", "Telling what happened"],
  ["Gesundheit: beim Arzt, in der Apotheke", "La santé\u00a0: chez le médecin, à la pharmacie", "Saúde: no médico, na farmácia", "Health: at the doctor's, at the pharmacy"],
  ["Schule und Arbeit beschreiben", "Décrire l'école et le travail", "Descrever a escola e o trabalho", "Describing school and work"],
  ["Einladen, zusagen, absagen", "Inviter, accepter, refuser", "Convidar, aceitar, recusar", "Inviting, accepting, declining"],
  ["Vergleichen und auswählen", "Comparer et choisir", "Comparar e escolher", "Comparing and choosing"],
  ["Pläne und Vorhaben", "Projets et intentions", "Planos e intenções", "Plans and intentions"],
  ["Menschen, Gefühle, Erlebnisse", "Les gens, les émotions, les expériences", "Pessoas, sentimentos, experiências", "People, feelings, experiences"]],
 B1:[
  ["Erlebnisse ausführlich erzählen", "Raconter en détail", "Contar experiências em pormenor", "Telling stories in detail"],
  ["Meinungen: zustimmen, widersprechen, begründen", "Opinions\u00a0: approuver, contredire, justifier", "Opiniões: concordar, discordar, justificar", "Opinions: agreeing, disagreeing, giving reasons"],
  ["Medien, Technik, Gewohnheiten", "Médias, technologie, habitudes", "Meios de comunicação, tecnologia, hábitos", "Media, technology, habits"],
  ["Probleme lösen und höflich reklamieren", "Résoudre des problèmes et se plaindre poliment", "Resolver problemas e reclamar com educação", "Solving problems and complaining politely"],
  ["Ausbildung und Beruf: Pläne, Bewerbung", "Formation et métier\u00a0: projets, candidature", "Formação e profissão: planos, candidatura", "Education and work: plans, applications"],
  ["Was wäre, wenn …? Wünsche und Träume", "Et si…\u00a0? Souhaits et rêves", "E se…? Desejos e sonhos", "What if…? Wishes and dreams"],
  ["Umwelt und Gesellschaft", "Environnement et société", "Ambiente e sociedade", "Environment and society"],
  ["Filme, Bücher, Musik: zusammenfassen und empfehlen", "Films, livres, musique\u00a0: résumer et recommander", "Filmes, livros, música: resumir e recomendar", "Films, books, music: summarising and recommending"]],
 B2:[
  ["Aktuelle Themen differenziert diskutieren", "Discuter de l'actualité avec nuance", "Discutir temas atuais com nuance", "Discussing current topics with nuance"],
  ["Abläufe und Zusammenhänge erklären", "Expliquer des processus", "Explicar processos", "Explaining processes"],
  ["Verhandeln und Lösungen finden", "Négocier et trouver des solutions", "Negociar e encontrar soluções", "Negotiating and finding solutions"],
  ["Abstrakte Themen: Werte, Zukunft der Arbeit", "Sujets abstraits\u00a0: valeurs, avenir du travail", "Temas abstratos: valores, futuro do trabalho", "Abstract topics: values, the future of work"],
  ["Berichten, was andere gesagt haben", "Rapporter les paroles des autres", "Relatar o que outros disseram", "Reporting what others said"],
  ["Überzeugend argumentieren", "Argumenter de façon convaincante", "Argumentar de forma convincente", "Arguing a case"],
  ["Redewendungen und Stilebenen", "Expressions et registres", "Expressões idiomáticas e registos", "Idioms and register"],
  ["Ein Projekt präsentieren und verteidigen", "Présenter et défendre un projet", "Apresentar e defender um projeto", "Presenting and defending a project"]],
};
// the structure each unit makes the learner notice, per language learned (instructions for the lesson writer, in English)
const GRAM={
 de:{
  A1:["sein, heissen, kommen aus; W-questions; verb in second position", "possessive articles mein/dein/sein/ihr; nominative; plural of family words", "separable verbs (aufstehen, anfangen); time expressions with um/am; regular present tense", "accusative with ein/kein/der; mögen and möchten", "dative after in/an/auf/neben for location; es gibt + accusative", "adjectives after sein; dieser/welcher; prices and plurals", "modal verbs können/wollen/müssen and the sentence bracket", "Perfekt with haben and sein (common verbs); war/hatte"],
  A2:["two-way prepositions: wohin (accusative) vs wo (dative); mit dem Zug, zu Fuss", "Perfekt of irregular and separable verbs; Präteritum of sein/haben/modals", "imperative; sollen; reflexive verbs (sich fühlen)", "subordinate clauses with weil and dass (verb at the end)", "wenn vs als; verbs with dative (helfen, gefallen)", "comparative and superlative; adjective endings after ein/der in nominative and accusative", "Futur with werden; um … zu; present for future plans", "relative clauses in nominative and accusative"],
  B1:["Präteritum in narration; Plusquamperfekt; nachdem/bevor", "obwohl, trotzdem, deshalb, während; expressing opinion with dass", "passive voice in present and Präteritum", "Konjunktiv II for polite requests (könnten, würden, hätte gern)", "infinitive with zu; indirect questions (ob, wann)", "Konjunktiv II for unreal conditions (wenn ich … wäre, würde ich …)", "genitive and prepositions wegen/trotz/während", "relative clauses with prepositions; was/wo as relative"],
  B2:["nominal style vs verbal style; complex connectors (indem, sofern, zumal)", "passive with modal verbs; sich lassen + infinitive; sein + zu", "Konjunktiv II in the past (hätte … sollen); regrets", "participles as adjectives (extended attributes)", "Konjunktiv I for reported speech", "two-part connectors (je … desto, sowohl … als auch, weder … noch, zwar … aber)", "modal particles (doch, ja, mal, eben); formal vs informal register", "text structure and complex noun phrases in presentations"]},
 fr:{
  A1:["être, s'appeler, venir de; intonation and est-ce que questions; tu vs vous", "avoir; possessive adjectives mon/ma/mes; gender of nouns", "present tense of -er verbs; telling the time; se lever (reflexive, basic)", "partitive articles du/de la/des and pas de; aimer + le/la/les", "il y a; prepositions of place; à/au/en with places", "adjective agreement and position; ce/cette/ces; quel; prices", "pouvoir, vouloir; futur proche (aller + infinitif)", "passé composé with avoir (regular verbs and faire, voir, prendre)"],
  A2:["passé composé with être and agreement; y; prepositions with transport", "imparfait vs passé composé (first contrast)", "impératif; reflexive verbs; devoir, il faut", "direct and indirect object pronouns le/la/les/lui/leur", "futur simple; si + présent", "comparatif and superlatif", "futur simple vs futur proche; quand + futur", "relative pronouns qui, que, où"],
  B1:["narrative tenses together; plus-que-parfait", "subjonctif présent after il faut que and opinions (je ne pense pas que)", "pronouns en and y; order of two pronouns", "conditionnel présent for politeness and advice", "expressing cause, consequence and purpose (puisque, donc, pour que)", "si + imparfait → conditionnel présent", "passive voice; nominalisation", "relative pronouns dont, lequel; gérondif"],
  B2:["subjonctif vs indicatif after verbs of opinion, doubt, feeling", "passive and pronominal passive (se vendre)", "conditionnel passé; si + plus-que-parfait; regrets", "participe présent, concession (bien que, quoique, avoir beau)", "discours rapporté and sequence of tenses", "advanced logical connectors (or, néanmoins, en revanche, d'autant plus que)", "registers (familier, courant, soutenu); mise en relief (c'est … qui/que)", "nominalisation and complex sentences in formal speech"]},
 pt:{
  A1:["ser, estar, chamar-se, ser de; questions; tu vs você/o senhor", "ter; possessives o meu/a minha; gender and plural", "present tense of regular -ar/-er/-ir verbs; telling the time; levantar-se", "gostar de with contractions (do, da, dos, das); no/na; querer", "haver (há); estar/ficar for location; prepositions of place with contractions", "adjective agreement; demonstratives este/esse/aquele; quanto custa", "poder, querer; ir + infinitive for the near future", "pretérito perfeito simples (regular verbs, ser/ir, ter, fazer)"],
  A2:["ir/vir with a/para/de and transport (de comboio or de trem according to the variant, a pé)", "pretérito perfeito vs imperfeito (first contrast)", "imperative; reflexive verbs; dever, ter de", "object pronouns (o/a/lhe/me/te) and their position", "future with ir; se + present; quando + future subjunctive (first contact)", "comparatives and superlatives (mais … do que, o mais …)", "futuro simples; plans with pensar em, tencionar", "relative pronouns que, onde, quem"],
  B1:["imperfeito vs perfeito in narration; mais-que-perfeito composto", "presente do conjuntivo after opinions, wishes and doubt", "personal infinitive", "condicional and imperfeito de cortesia for polite requests", "cause, consequence and purpose (como, por isso, para + infinitivo pessoal, para que)", "se + imperfeito do conjuntivo → condicional", "passive voice; passive with se", "relative clauses with prepositions; cujo"],
  B2:["choice of conjuntivo tenses after conjunctions (embora, caso, a não ser que)", "passive, impersonal se and impersonal constructions", "condicional composto; se + mais-que-perfeito do conjuntivo; regrets", "gerúndio vs a + infinitivo; participle clauses", "discurso indireto and sequence of tenses", "advanced connectors; futuro do conjuntivo in formal use", "register and pronoun placement (próclise, ênclise, mesóclise)", "nominalisation and complex sentences in formal speech"]},
 en:{
  A1:["to be; subject pronouns; yes/no and wh-questions", "have or have got (according to the variant); possessive 's; my/your/his/her", "present simple with he/she/it -s; adverbs of frequency; telling the time", "a/an/some/any; countable and uncountable; like + -ing; would like", "there is/there are; prepositions of place", "this/that/these/those; how much/how many; adjectives before nouns", "can; want to; be going to for plans", "past simple (regular and common irregular verbs); was/were"],
  A2:["present continuous vs present simple", "past simple irregular verbs; past continuous (first contact)", "should, must, have to; imperatives", "object pronouns; because/so/but; present perfect with ever/never", "will vs going to; first conditional", "comparatives and superlatives", "future forms and time clauses (when, as soon as)", "relative clauses with who/which/that; present perfect for experience vs past simple"],
  B1:["past simple, past continuous and past perfect in narration", "linking words although, however, whereas; giving opinions", "used to; present perfect continuous", "polite requests and indirect questions", "gerund vs infinitive", "second conditional; wish + past", "passive voice in several tenses", "non-defining relative clauses; recommending (you should, it's worth -ing)"],
  B2:["hedging and modals of speculation (might, must have, can't have)", "advanced passive; causative have/get", "third and mixed conditionals", "participle clauses", "reported speech and reporting verbs", "discourse markers; emphasis with inversion and cleft sentences (first contact)", "idioms, phrasal verbs and register", "nominalisation and signposting in presentations"]},
};
// special characters of each language, offered under every writing field
const KEYS={"de": ["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"], "fr": ["é", "è", "ê", "à", "ç", "ù", "â", "î", "ô", "û", "ë", "ï", "œ", "É"], "pt": ["ã", "õ", "á", "é", "í", "ó", "ú", "â", "ê", "ô", "à", "ç"], "en": []};
window.__TU_DATA={LANGS,LN,LNEN,VARIANTS,VARN,SRCODE,LEVELS,UI,SAY,UNITS,GRAM,KEYS};
})();
(function(){
"use strict";
if(window.TUTOR)return;
const {LANGS,LN,LNEN,VARIANTS,VARN,SRCODE,LEVELS,UI,SAY,UNITS,GRAM}=window.__TU_DATA;
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const uid=()=>Math.random().toString(36).slice(2,9),DAY=864e5;
const dayKey=t=>{const d=new Date(t||Date.now());return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const BASE=new URL("tutor/",document.baseURI).href;

/* ================= profiles ================= */
const TU={screen:"who",P:null,les:null,talk:null,rev:null,edit:null,gen:{},greeted:{},busy:false};
// the language the app itself is set to (German, French or English): what a new learner most likely speaks
const appL=()=>{try{const l=typeof I18N!=="undefined"?I18N.lang():"de";return UI[l]?l:"de"}catch(e){return"de"}};
function mk(name,kid){const from=appL(),to=kid?(from==="fr"?"de":"fr"):(from==="en"?"de":"en");return{id:uid(),name:name||"",kid:!!kid,from,to,va:"",level:"A1",lv0:true,setup:false,placed:false,why:"",interests:"",mins:kid?10:15,unit:0,units:{},srs:[],errs:[],gr:[],sk:{},dial:0,hs:0,rec:[],est:[],streak:0,last:"",lessons:0,next:null,slow:false,pace:1,mute:false,day:{k:"",pts:0}}}
// German is written the Swiss way in this app (ss, never ß). Lessons, words and notes that were stored before every new lesson
// was checked for it are set right once. (Only where German is the learner's own language: the language learned then has no ß.)
const deSS=o=>{if(typeof o==="string")return o.replace(/ß/g,"ss");if(Array.isArray(o)){for(let i=0;i<o.length;i++)o[i]=deSS(o[i])}else if(o&&typeof o==="object"){for(const k in o)o[k]=deSS(o[k])}return o};
function fixP(p){if(p.pace!==1){p.pace=1;p.slow=false}const d=mk();for(const k in d)if(p[k]===undefined)p[k]=d[k];if(p.ss!==1&&p.from==="de"&&p.to!=="de"){try{deSS(p.next);deSS(p.srs);deSS(p.gr);deSS(p.errs)}catch(e){}p.ss=1}return p}
function store(){if(!S.tutor||!Array.isArray(S.tutor.profiles)){const has=S.name&&S.name!=="Spieler";S.tutor={v:1,cur:null,profiles:has?[mk(S.name,!(typeof FAM!=="undefined"&&FAM.role()==="eltern"))]:[]}}S.tutor.profiles.forEach(fixP);return S.tutor}
const keep=()=>{try{save()}catch(e){}};
const P=()=>TU.P;
/* ---- the tutors: a woman and a man. Each person chooses one (kept with that person's courses); the face, the voice,
   the name in every text and the words a tutor uses about herself or himself follow the choice ---- */
const TUTORS={lena:{id:"lena",name:"Lena",g:"f",voice:"F3",dir:"lena/",still:"lena.jpg",v:"4"},leo:{id:"leo",name:"Leo",g:"m",voice:"M4",dir:"leo/",still:"leo.jpg",v:"1"}};
const tutorId=()=>{try{const s=S.tutor;return s&&TUTORS[s.who]?s.who:"lena"}catch(e){return"lena"}};
const tutor=()=>TUTORS[tutorId()];
// a text that depends on the tutor: {f, m} = said of a woman or of a man; {T} = the tutor's name
const tx=v=>{const tu=tutor();if(v&&typeof v==="object"&&!Array.isArray(v)&&("f" in v||"m" in v))v=v[tu.g]!==undefined?v[tu.g]:v.f;return typeof v==="string"?v.replace(/\{T\}/g,tu.name):v};
const t=k=>{const p=TU.edit||TU.P,l=UI[(p&&p.from)||appL()]||UI.de;return tx(l[k]!==undefined?l[k]:UI.de[k])};
const lvI=p=>LEVELS.indexOf((p||P()).level);
// texts that depend on a number ("1 Lektion", "2 Lektionen"; French counts 0 as one), labels before a colon, quotation marks
const uiLang=()=>{const p=TU.edit||TU.P;return (p&&p.from)||appL()};
const tnL=(l,k,n)=>{const f=(UI[l]||UI.de)[k];return String(f[(l==="fr"?n<2:n===1)?0:1]).replace("{n}",n)};
const tn=(k,n)=>tnL(uiLang(),k,n);
const lbl=k=>t(k)+(uiLang()==="fr"?"\u00a0:":":");
const quo=s=>{const q=t("quote");return q[0]+s+q[1]};
// Lena's fixed lines in the variant that is being learned (Brazilian Portuguese has its own)
const sayOf=(l,p)=>SAY[l==="pt"&&p&&p.to==="pt"&&(p.va||"")==="br"?"pt-br":l];
/* ---- what Claude writes is tidied by rule before it is shown: Swiss spelling (ss, never ß) in German explanations and in
   German as learned in the Swiss variant; French spacing before ? ! : ; and inside « »; no leftover formatting marks ---- */
const frSp=s=>s.replace(/ ([?!:;»])/g,"\u00a0$1").replace(/« /g,"«\u00a0");
const tidy=s=>String(s==null?"":s).replace(/\*\*|`/g,"").replace(/[ \t]+/g," ").trim();
const natT=(p,s)=>{s=tidy(s);if(p.from==="de")s=s.replace(/ß/g,"ss");if(p.from==="fr")s=frSp(s);return s};
const tgT=(p,s)=>{s=tidy(s);if(p.to==="de"&&(p.va||"ch")==="ch")s=s.replace(/ß/g,"ss");if(p.to==="fr")s=frSp(s);return s};
const mixT=(p,s)=>{s=tidy(s);if(p.from==="de"||(p.to==="de"&&(p.va||"ch")==="ch"))s=s.replace(/ß/g,"ss");return s};
const va=p=>{p=p||P();return p.va||VARIANTS[p.to][0][0]};
const unitTitle=(p,lv,u)=>UNITS[lv][u][LANGS.indexOf(p.from)];
const lessonKey=p=>p.from+">"+p.to+":"+p.level+":"+p.unit;
function touchStreak(p){const today=dayKey();if(p.last===today)return;p.streak=p.last===dayKey(Date.now()-DAY)?(p.streak||0)+1:1;p.last=today}

/* ================= words: compare what was heard or typed with what was expected ================= */
const fold=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ß/g,"ss").replace(/œ/g,"oe").replace(/æ/g,"ae");
const norm=s=>String(s||"").toLowerCase().replace(/[’`´]/g,"'").replace(/[.,!?;:¿¡"«»“”„()\[\]…–—]/g," ").replace(/\s+/g," ").trim();
const words=s=>norm(s).split(" ").filter(Boolean);
// "ok": the same; "accent": the same except accents/ß; "": different
function same(a,b){const x=norm(a),y=norm(b);if(x===y)return"ok";return fold(x)===fold(y)?"accent":""}
function matchAny(ans,list){let best="";for(const a of list){const r=same(ans,a);if(r==="ok")return"ok";if(r)best=r}return best}
// which expected words were heard (longest common subsequence; accents and case do not count for speech)
function align(expected,heard){const E=words(expected).map(fold),H=words(heard).map(fold),n=E.length,m=H.length,dp=[];
 for(let i=0;i<=n;i++){dp.push(new Uint16Array(m+1))}
 for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)dp[i][j]=E[i]===H[j]?dp[i+1][j+1]+1:Math.max(dp[i+1][j],dp[i][j+1]);
 const hit=new Array(n).fill(false);let i=0,j=0;while(i<n&&j<m){if(E[i]===H[j]){hit[i]=true;i++;j++}else if(dp[i+1][j]>=dp[i][j+1])i++;else j++}
 return{hit,ratio:n?hit.filter(Boolean).length/n:0}}

/* ================= Lena's face ================= */
let FACE=null,FMOD=null,faceP=null;
let faceOf="",faceRO=null;
function faceLoad(){const tu=tutor();if(faceP&&faceOf===tu.id)return faceP;const cv=$("tuCanvas");if(!cv)return Promise.resolve(null);
 if(FACE){try{FACE.dispose()}catch(e){}FACE=null;const st=$("tuStage");if(st)st.classList.remove("live")}faceOf=tu.id;
 const mine=faceP=(async()=>{try{const m=await import(BASE+"face.js?v=4");const f=new m.TutorFace(cv);await f.load(BASE+tu.dir+"?v="+tu.v);if(faceP!==mine){f.dispose();return null}FACE=f;FMOD=m;const st=$("tuStage");if(st)st.classList.add("live");
   if(!faceRO){try{faceRO=new ResizeObserver(()=>{if(FACE)FACE.resize()});faceRO.observe(cv)}catch(e){}}return f}catch(e){if(faceP===mine)FACE=null;return null}})();
 return faceP}
// the learner picks the other tutor: face, still picture, voice and prepared sentences change at once
function setTutor(id){if(!TUTORS[id]||id===tutorId())return false;stopSay();store().who=id;keep();READY.clear();const im=document.querySelector("#tuStage .tu-still");if(im)im.src=BASE+TUTORS[id].still+"?v="+TUTORS[id].v;faceLoad();return true}
function faceState(s){if(FACE)FACE.setState(s);const el=$("tuStage");if(el)el.dataset.state=s}
window.addEventListener("resize",()=>{if(FACE)FACE.resize()});
document.addEventListener("visibilitychange",()=>{if(FACE)FACE.pause(document.visibilityState!=="visible"||!viewOn())});
const viewOn=()=>{const v=$("v-tutor");return !!(v&&v.classList.contains("on"))};

/* ================= the tutor's voice: the PokeLearn voice on the device (same model as the dictations) – a woman's voice for Lena, a man's for Leo ================= */
const PAD=.12;
let sayTok=0,curCtl=null;
const liveOK=()=>{try{return typeof LIVE!=="undefined"&&LIVE.ok()}catch(e){return false}};
// Everything is spoken at its natural pace; the tortoise slows the new language down when the learner asks for it. (Slowing down was the
// normal setting at first. It stretched every recording and took away what makes the voice sound natural: fixP switches it off once.)
function speed(p,lang){p=p||P()||{};if(p.slow!==true||lang&&lang===p.from&&lang!==p.to)return 1;const i=Math.max(0,LEVELS.indexOf(p.level));return i<=0?.82:i===1?.86:.9}
function setSub(text,tr){const el=$("tuSub");if(!el)return;if(!text){el.hidden=true;el.innerHTML="";return}el.hidden=false;el.classList.toggle("long",(String(text).length+(tr?String(tr).length:0))>64);el.innerHTML=`<span>${esc(text)}</span>${tr?`<small>${esc(tr)}</small>`:""}`}
function stopSay(){sayTok++;try{if(curCtl&&curCtl.stop)curCtl.stop()}catch(e){}curCtl=null;try{if(typeof PEL!=="undefined"&&PEL&&!PEL.paused)PEL.pause()}catch(e){}try{speechSynthesis.cancel()}catch(e){}if(FACE)FACE.stopSpeaking();faceState("idle")}
const splitSay=text=>{const out=[];String(text).replace(/\s+/g," ").trim().split(/(?<=[.!?…])\s+/).forEach(s=>{if(!s)return;if(out.length&&(out[out.length-1].length<28||s.length<14))out[out.length-1]+=" "+s;else out.push(s)});return out.length?out:[String(text)]};
// a stand-in loudness curve for the device voice (its sound cannot be read): syllables at a normal pace
function fakePcm(text,rate){const sr=1000,dur=Math.max(.5,text.length/(15*(rate||1))),a=new Float32Array(Math.floor(dur*sr));for(let i=0;i<a.length;i++){const s=i/sr;a[i]=(.06+.05*Math.sin(s*31)+.03*Math.sin(s*77))*(Math.sin(s*Math.PI*2*4.2)>-.6?1:.05)}return{a,sr,dur}}
function devVoice(lang,code){try{const vs=speechSynthesis.getVoices().filter(v=>v.lang&&v.lang.toLowerCase().startsWith(lang));if(!vs.length)return null;
  const fem=/female|frau|femme|mulher|anna|petra|audrey|amelie|amélie|marie|joana|catarina|luciana|fernanda|samantha|serena|kate|karen|moira|helena|sara|ellen|flo|sandy|shelley|google/i,c=code.toLowerCase();
  const mal=/\bmale|mann|homme|homem|markus|yannick|viktor|martin|thomas|jacques|daniel|nicolas|joaquim|felipe|luciano|diogo|aaron|arthur|gordon|oliver|fred|alex|tom\b|reed|rocko|eddy|grandpa/i,want=tutor().g==="m"?v=>mal.test(v.name)&&!fem.test(v.name):v=>fem.test(v.name);
  return vs.find(v=>v.lang.toLowerCase()===c&&want(v))||vs.find(want)||vs.find(v=>v.lang.toLowerCase()===c)||vs[0]}catch(e){return null}}
function devSpeak(text,lang,code,rate){return new Promise(res=>{try{if(!("speechSynthesis" in window))return res("none");const u=new SpeechSynthesisUtterance(text);const v=devVoice(lang,code);if(v)u.voice=v;u.lang=v?v.lang:code;u.rate=rate;let done=false;const fin=r=>{if(done)return;done=true;clearTimeout(to);res(r)};u.onend=()=>fin("ok");u.onerror=()=>fin("err");const to=setTimeout(()=>fin("ok"),window.__TU_FAST?30:text.length*120/rate+4000);speechSynthesis.speak(u)}catch(e){res("err")}})}
const codeOf=(lang,p)=>{p=p||P()||{};const m=SRCODE[lang]||{};return m[lang===p.to?va(p):Object.keys(m)[0]]||Object.values(m)[0]||lang};
/* ---- a natural flow of speech ----
   The voice is computed on the device and needs about as long as the sentence lasts. So that she does not stop to "think"
   between sentences: (1) everything that can be known ahead is computed ahead, (2) a long sentence is cut at a comma into
   pieces of similar length, so the next piece is ready while the current one is heard, (3) pieces that are ready are joined
   and played in one go, (4) the sound shaping is done ahead too, and (5) the waiting dots only show after half a second. */
function flow(text){const out=[];for(const s of splitSay(text)){if(s.length>46){const m=[...s.matchAll(/[,;:–—]\s+/g)].map(x=>x.index+x[0].length).filter(k=>k>=14&&s.length-k>=14);
   if(m.length){const mid=s.length/2,k=m.reduce((a,b)=>Math.abs(b-mid)<Math.abs(a-mid)?b:a);out.push(s.slice(0,k).trim(),s.slice(k).trim());continue}}out.push(s)}return out}
/* ---- made ahead, kept on the device ----
   BANK holds finished sentences, ready to play (with the sound shaping done). What belongs to a lesson is also written to
   IndexedDB ("pokelearn-say"), so a lesson prepared earlier speaks at once after the app was closed – nothing is computed twice.
   In memory only the last 16 MB stay (a phone has little to spare next to the voice model); the rest is read from the device
   when it is spoken, which takes a few milliseconds. Kept: at most 50 MB and 30 days, the oldest go first. The key is language | voice | speed | text – the same for making
   ahead and for speaking (until 20 Dec the two used different speeds, so nothing made ahead was ever found). */
const BANK=new Map(),WANT=new Set(),GOT=new Set(),BANK_MEM=16e6,KEEP_MAX=50e6,KEEP_DAYS=30;let bankN=0,keptP=null,dbP=null;
const bkey=(text,lang,sp,vo)=>lang+"|"+vo+"|"+Math.round(sp*100)/100+"|"+text;
const rq=r=>new Promise(res=>{r.onsuccess=()=>res(r.result);r.onerror=()=>res(undefined)});
function sdb(){return dbP||(dbP=new Promise(res=>{try{const r=indexedDB.open("pokelearn-say",1);r.onupgradeneeded=()=>{const d=r.result;for(const n of ["a","m"])if(!d.objectStoreNames.contains(n))d.createObjectStore(n)};r.onsuccess=()=>res(r.result);r.onerror=()=>res(null);r.onblocked=()=>res(null)}catch(e){res(null)}}))}
// what lies on the device: key → [bytes, time]. Read once; old and surplus sentences are removed on the way.
function kept(){return keptP||(keptP=(async()=>{const m=new Map(),d=await sdb();if(!d)return m;
 try{const st=d.transaction("m").objectStore("m"),[ks,vs]=await Promise.all([rq(st.getAllKeys()),rq(st.getAll())]);(ks||[]).forEach((k,i)=>{if(Array.isArray(vs[i]))m.set(k,vs[i])})}catch(e){}
 keptTrim(m,d);return m})())}
function keptTrim(m,d){try{const now=Date.now(),gone=[];let sum=0;for(const [k,v] of [...m].sort((a,b)=>b[1][1]-a[1][1])){if(now-v[1]>KEEP_DAYS*864e5||sum+v[0]>KEEP_MAX){gone.push(k);m.delete(k)}else sum+=v[0]}
 m.sum=sum;if(gone.length){const tx=d.transaction(["a","m"],"readwrite");gone.forEach(k=>{tx.objectStore("a").delete(k);tx.objectStore("m").delete(k)})}}catch(e){}}
function bankMem(k,e){if(BANK.has(k))return;BANK.set(k,e);bankN+=e.a.length*4;while(bankN>BANK_MEM&&BANK.size>1){const f=BANK.keys().next().value;bankN-=BANK.get(f).a.length*4;BANK.delete(f)}}
async function bankGet(k){const h=BANK.get(k);if(h)return h;const K=await kept();if(!K.has(k))return null;const d=await sdb();if(!d)return null;
 try{const v=await rq(d.transaction("a").objectStore("a").get(k));if(!v||!v.p){K.delete(k);return null}const i=new Int16Array(v.p),a=new Float32Array(i.length);for(let n=0;n<i.length;n++)a[n]=i[n]/32767;const e={a,sr:v.sr};bankMem(k,e);return e}catch(e){return null}}
async function bankPut(k,a,sr,keepIt){bankMem(k,{a,sr});if(!keepIt)return;const K=await kept(),d=await sdb();if(!d||K.has(k))return;
 try{const i=new Int16Array(a.length);for(let n=0;n<a.length;n++){const v=a[n];i[n]=v>=1?32767:v<=-1?-32767:Math.round(v*32767)}const meta=[i.byteLength,Date.now()],tx=d.transaction(["a","m"],"readwrite");tx.objectStore("a").put({p:i.buffer,sr},k);tx.objectStore("m").put(meta,k);K.set(k,meta);K.sum=(K.sum||0)+meta[0];if(K.sum>KEEP_MAX)keptTrim(K,d)}catch(e){}}
// a sentence the voice made ahead arrives: shape the sound once, keep it
let madeOn=false;function bankWire(){if(madeOn||!liveOK()||!LIVE.onMade)return;madeOn=true;LIVE.onMade(m=>{try{const k=bkey(m.text,m.lang,m.speed,m.voice);if(BANK.has(k)||GOT.has(k)||!m.audio||!m.audio.length)return;const sr=m.sr||24000,fin=()=>GOT.delete(k);GOT.add(k);voiceFx(m.audio,sr).then(fx=>bankPut(k,fx,sr,true),()=>bankPut(k,m.audio,sr,true)).then(fin,fin);if(TU.onMade)try{TU.onMade(k)}catch(e){}}catch(e){}})}
/* ---- two languages in one sentence ----
   «Mit "ser" sagst du, wer jemand ist»: the explanation is in the learner's own language, the examples in it are in the new one.
   Every stretch is spoken in its own language, so a Portuguese word sounds Portuguese also inside a German sentence.
   The writer puts the words of the new language in quotation marks (see QUAL); which of the quoted words really belong to it, and
   words without marks in older lessons, are told apart with the words of the lesson itself. */
const QSPAN=/«\s*([^«»]+?)\s*»|„([^„“”"]+)[“”"]|“([^“”]+)”|"([^"]+)"|‹\s*([^‹›]+?)\s*›|(^|[\s(\/])['‘]([^'‘’]+)['’](?=$|[\s.,;:!?)\/])/g;
// everyday words of the four languages that are never taken for a word of the other one
const COMMON={de:"aber alle allein als also alt am an andere auch auf aus bald bei beide beim bin bis bist bitte brauchst da dabei damit dann das dass dein deine dem den denn der des dich die dies diese dieser dieses dir doch dort du durch ein eine einem einen einer eines er erst es etwas euch falls fast form für ganz gern gibt gross grosse gut hast hat heisst hier hin ich ihm ihn ihr ihre im immer in ist ja jede jeder jedes jetzt kann kannst kein keine klein kommt lang lerne machst mal man mehr mein meist mich mir mit muss musst nach nämlich neu nicht nichts nie nimmst noch nun nur ob oben oder ohne orte paar passt plus sagen sagst sagt satz sehr sein seine selbst sich sie sind so soll sondern statt steht stets tag total tun über um und uns unter viel vom von vor war was weg weil wenn wer werden wie wir wird wo wort zu zum zur zwei",
 fr:"a ai alors après as au aussi autre aux avec avoir bien bon c'est car ce ces cela cette chose comme comment dans de des deux devant dire dis dit donc du elle elles en encore est et être fait femme forme forte homme il ils je jour la le les leur lui ma mais masculin même mes moi mon mot ne nom non nos notre nous on ou où par pas petit peu plus pour quand que quel quelle qui quoi sa sans se ses si son sont sous sur ta te tes toi ton toujours tout toute tu un une utilise verbe verbes vers voir vos votre vous y",
 pt:"a ainda antes ao aos aqui as assim até bem com como da das de dela dele depois diz dizer do dois dos e ela ele eles em então entre era essa esse esta este eu faz foi forma há isso isto já lhe mais mas me mesmo meu minha muito na nas não nem no nos nós o onde os ou outra outro palavra palavras para pela pelo por porque pouco quando que quem se sem sempre ser seu sua são só também te tem teu toda todo tu tua um uma usa usas verbo verbos você",
 en:"a about after all also an and any are as at be because been before but by can come did do does don't for form from get go good had has have he her here him his how i if in into is it its just like man me mean means more most my new no not now of on one only or other our out over plus same say says see she so some such than that the their them then there these they this time to too two under up us use used verb verbs very was way we well what when where which who will with word words would you your"};
const CMN={};const common=l=>CMN[l]||(CMN[l]=new Set((COMMON[l]||"").split(" ")));
const LEXC=new WeakMap();let lexCur=null;
const unquote=s=>String(s||"").replace(QSPAN," ");
// the words of a lesson, by language
function lexOf(L){if(!L||typeof L!=="object")return null;let x=LEXC.get(L);if(x)return x;x={T:new Set(),N:new Set()};const A=a=>Array.isArray(a)?a:[],T=s=>words(s).forEach(w=>x.T.add(w)),N=s=>words(unquote(s)).forEach(w=>x.N.add(w));
 try{const g=L.grammar||{},r=L.roleplay||{},d=L.dialogue||{};A(d.lines).forEach(l=>{T(l.t);N(l.n)});A(L.vocab).forEach(v=>{T(v.t);T(v.ex);N(v.n)});A(g.examples).forEach(e=>{T(e.t);N(e.n)});A(L.shadow).forEach(e=>{T(e.t);N(e.n)});A(r.phrases).forEach(e=>{T(e.t);N(e.n)});T(r.opener);
  A(L.exercises).forEach(e=>{if(e.type==="translate"||e.type==="gap"||e.type==="fix")A(e.a).forEach(T);else if(e.type==="order")T(e.a);else if(e.type==="mc")A(e.opts).forEach(T);if(e.type!=="fix")T(e.type==="translate"?"":e.q);N(e.n)});
  A(L.check).forEach(c=>{N(c.q);A(c.opts).forEach(N)});N(L.goal);N(L.title);N(d.scene);N(r.scene);A(r.goals).forEach(N);A(g.pattern).forEach(row=>A(row).slice(1).forEach(T))}catch(e){}
 LEXC.set(L,x);return x}
const lexNow=()=>lexCur||(TU.les&&TU.les.L)||(P()&&P().next&&P().next.les)||null;
// characters only one of the languages has
const ONLY={de:/[äöüß]/i,pt:/[ãõ]|ção|nh[aeo]|lh[aeo]/i,fr:/[èœûëï]|[^r]ê/i};
// does a quoted stretch belong to the new language? Unknown words do; the learner's own words (a translation in quotes) do not
function isNew(s,nat,to,X,tr){const w=words(s);if(!w.length)return false;let n=0;const cn=common(nat),ct=common(to);
 for(const x of w){const inT=(X&&X.T.has(x))||ct.has(x),inN=(X&&X.N.has(x))||cn.has(x);if(inT&&!inN)n+=2;else if(inN&&!inT)n-=2;if(ONLY[to]&&ONLY[to].test(x))n+=2;if(ONLY[nat]&&ONLY[nat].test(x))n-=2}return tr?n>0:n>=0}
// what is read aloud: signs become pauses, endings («-ar») lose their hyphen
const spoken=s=>String(s).replace(/\u00a0/g," ").replace(/_{2,}/g," … ").replace(/\s*(?:→|=|⇒)\s*/g,": ").replace(/\s*[\/|]\s*/g,", ").replace(/\s*\+\s*/g,", ").replace(/\s*[()\[\]]\s*/g,", ").replace(/(^|[\s,«"„“])[-–~](?=\p{L})/gu,"$1").replace(/\s+/g," ").replace(/\s+([.,;:!?…])/g,"$1").replace(/([,;:])(?:\s*[,;:])+/g,"$1").replace(/,\s*([.!?…])/g,"$1").replace(/^[\s,;:.]+/,"").trim();
// a text as a list of stretches: [language, words]
function langSegs(text,lang,p,L){text=String(text||"");const nat=p&&p.from,to=p&&p.to;if(!p||lang!==nat||nat===to)return[[lang,spoken(text)||text]];
 const X=lexOf(L===undefined?lexNow():L),out=[],put=(l,s)=>{const q=out[out.length-1];if(q&&q[0]===l)q[1]+=s;else out.push([l,s])};
 // words without marks: only when they can hardly be anything else
 const plain=s=>{const cn=common(nat);s.split(/(\s+)/).forEach(tok=>{const w=words(tok);const bare=tok.replace(/^[^\p{L}]+|[^\p{L}]+$/gu,""),hit=w.length&&bare&&(to==="de"||bare===bare.toLowerCase())&&w.every(x=>(X&&X.T.has(x)&&!X.N.has(x)&&!cn.has(x))||(ONLY[to]&&ONLY[to].test(x)&&!cn.has(x)&&!(X&&X.N.has(x))&&x.length>=3&&to!=="fr"));
   if(/^\s+$/.test(tok)||!tok){const q=out[out.length-1];if(q)q[1]+=tok;return}if(hit){const a=tok.indexOf(bare),pre=tok.slice(0,a),post=tok.slice(a+bare.length);if(pre)put(nat,pre);put(to,bare);if(post)put(nat,post)}else put(nat,tok)})};
 let at=0,was=false;for(const m of text.matchAll(QSPAN)){const lead=m[6]||"",q=m[1]||m[2]||m[3]||m[4]||m[5]||m[7];const mid=text.slice(at,m.index);plain(mid+lead);
  // «ser» heisst «sein»: what stands after «means» is the translation
  was=isNew(q,nat,to,X,was&&/^\s*(?:=|heisst|bedeutet|meint|means|signifie|veut dire|significa|quer dizer)\s*$/i.test(mid));if(was)put(to,q+" ");else put(nat,q+" ");at=m.index+m[0].length}
 plain(text.slice(at));
 // punctuation goes with the stretch before it; a stretch that goes on ends with a comma, so the voice stays up
 const res=[];for(let [l,s] of out){let q=s.trim();const lead=q.match(/^[.,;:!?…)\]»“”"]+/);if(lead&&res.length){const c=(lead[0].match(/[.!?…]/)||lead[0].match(/[,;:]/)||[""])[0];if(c){const z=res[res.length-1];z[1]=/[.!?…]$/.test(z[1])?z[1]:z[1].replace(/[,;:]$/,"")+c}q=q.slice(lead[0].length)}
  q=spoken(q);if(!/[\p{L}\p{N}]/u.test(q))continue;const z=res[res.length-1];if(z&&z[0]===l)z[1]+=" "+q;else res.push([l,q])}
 res.forEach((x,i)=>{if(i<res.length-1&&!/[.,;:!?…]$/.test(x[1])){x[1]+=",";x[2]=1}});   // [2]: the comma is only for the melody, no real pause
 return res.length?res:[[lang,spoken(text)||text]]}
const GAPS=(a,b)=>a.m?.05:/[.!?…:]$/.test(a.t)?(a.l===b.l?.17:.22):.1;
// the pieces for the voice on the device (short, see flow) and for the recordings (whole sentences)
const segParts=(text,lang,p,cut,L)=>{const out=[];for(const [l,s,m] of langSegs(text,lang,p,L)){const c=cut(s);c.forEach((x,i)=>out.push({t:x,l,m:m&&i===c.length-1?1:0}))}return out};
const devParts=(text,lang,p,L)=>segParts(text,lang,p,flow,L),recParts=(text,lang,p,L)=>segParts(text,lang,p,splitSay,L);

/* ---- the natural voice: recordings ----
   The dictations are read by recordings of a large voice model (Qwen3-TTS), far more natural than the model that runs on the phone.
   A lesson is written ahead, so its sentences can be recorded the same way before it is opened: sayJobs() puts them on the public list
   of recordings to make (index.html, vjPublish), the recorder (tools/voice_render.py) stores each stretch as t/<key>.mp3 on the branch
   «stimme» and lists it in t/index.json. Lena has the woman's voice of the dictations, Leo the man's – the same person in every language.
   Whatever is recorded is heard as a recording, always; only a sentence that is not recorded (yet) is spoken on the device:
   live conversation and corrections of the learner's own texts cannot be known ahead and stay with the voice on the device.
   Nothing personal is ever listed: a sentence with the name of a person of this device is not recorded. */
const RECB=()=>window.__TU_REC||"https://raw.githubusercontent.com/Domala-ch/pokelearn-lesen/stimme/t/";
const ix0=()=>{try{return new Set(JSON.parse(localStorage.getItem("pl-say-ix")||"[]"))}catch(e){return new Set()}};   // the list as it was last time: known from the first moment
// a recording that was made again has a number (index.json, «r»): devices then fetch the new one instead of the one they kept
const rv0=()=>{try{return JSON.parse(localStorage.getItem("pl-say-r")||"{}")||{}}catch(e){return{}}};
const REC_={ix:ix0(),rv:rv0(),at:0,pr:null,got:new Map(),bad:new Set()};
const recOn=()=>{try{return STANDALONE&&window.__TU_NOREC!==true&&S.tuRec!==false}catch(e){return false}};
// a file of the branch «stimme». The public address may be up to five minutes behind; a device that is connected to the family's store
// can ask GitHub itself and has new recordings at once
async function recNet(f,fresh){let tk=null;try{const c=!window.__TU_REC&&SYNC.cfg&&SYNC.cfg();tk=c&&c.token}catch(e){}
 const api=()=>fetch("https://api.github.com/repos/Domala-ch/pokelearn-lesen/contents/t/"+f.split("?")[0]+"?ref=stimme",{headers:{Accept:"application/vnd.github.raw+json",Authorization:"Bearer "+tk},cache:"no-store"}),pub=()=>fetch(RECB()+f);
 let r=null;for(const g of tk?(fresh?[api,pub]:[pub,api]):[pub]){try{r=await g();if(r.ok)return r.arrayBuffer()}catch(e){}}throw new Error("rec "+(r?r.status:"offline"))}
function recIndex(force){if(!recOn())return Promise.resolve(REC_.ix);if(REC_.pr)return REC_.pr;if(!force&&Date.now()-REC_.at<45000)return Promise.resolve(REC_.ix);REC_.at=Date.now();
 return REC_.pr=recNet("index.json",true).then(m=>JSON.parse(new TextDecoder().decode(m))).then(j=>{if(j&&j.k){REC_.ix=new Set(Object.keys(j.k));REC_.rv=j.r||{};REC_.bad.clear();try{localStorage.setItem("pl-say-r",JSON.stringify(REC_.rv));localStorage.setItem("pl-say-ix",JSON.stringify([...REC_.ix]))}catch(e){}}},()=>{}).then(()=>{REC_.pr=null;return REC_.ix})}
// the names of the people on this device; a name that only addresses the learner («Hallo Nico!») is left out of the spoken words
const names=()=>{const s=new Set();try{store().profiles.forEach(p=>p.name&&s.add(p.name))}catch(e){}try{FAM.list().forEach(p=>p.name&&s.add(p.name))}catch(e){}try{if(S.name&&S.name!=="Spieler")s.add(S.name)}catch(e){}return[...s].map(x=>x.trim()).filter(x=>x.length>=2)};
const rxe=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
function pubText(text){let s=String(text||"");for(const n of names()){const N=rxe(n);s=s.replace(new RegExp("^(hallo|hi|hey|hello|guten (?:tag|morgen|abend)|good (?:morning|evening)|bonjour|bonsoir|salut|coucou|olá|oi|bom dia|boa (?:tarde|noite)),?\\s+"+N+"(?=\\s*[!.,?])","iu"),"$1").replace(new RegExp(",\\s*"+N+"(?=\\s*[.!?,])","giu"),"").replace(new RegExp("^"+N+",\\s*","iu"),"");
  if(new RegExp("(^|[^\\p{L}])"+N+"(?=$|[^\\p{L}])","iu").test(s))return null;}
 return /@|https?:|\d{5,}/.test(s)?null:s}
// Portuguese as in Brazil («br») and as in Portugal are recorded separately: the pronunciation is different
const recLang=(l,p)=>l==="pt"&&p&&p.to==="pt"&&va(p)==="br"?"br":l;
const recKey=(t,l)=>`${l}-${tutor().g}-${hashStr(t)}${t.length.toString(36)}`;
function recList(text,lang,p,L){const s=pubText(text);if(!s)return null;return recParts(s,lang,p,L).map(x=>{const rl=recLang(x.l,p);return Object.assign(x,{k:recKey(x.t,rl),rl})})}
const recHas=(text,lang,p,L)=>{const R=recOn()&&REC_.ix.size?recList(text,lang,p,L):null;return R&&R.length&&R.every(x=>REC_.ix.has(x.k)&&!REC_.bad.has(x.k))?R:null};
// a role-play whose tutor lines are written ahead (all new lessons): it can be spoken by recordings and never has to wait
const scripted=L=>!!(L&&L.roleplay&&Array.isArray(L.roleplay.turns)&&L.roleplay.turns.length>=3);
// one recording: from memory, from the device, or from the net (then kept on the device)
const mp3=new Map(),rid=k=>`r${REC_.rv[k]||""}|${k}`;
async function recBytes(k){const id=rid(k),d=await sdb(),K=await kept();if(d&&K.has(id)){try{const v=await rq(d.transaction("a").objectStore("a").get(id));if(v&&v.m)return v.m}catch(e){}}
 const m=await recNet(k+".mp3"+(REC_.rv[k]?"?r="+REC_.rv[k]:""));if(d)try{const meta=[m.byteLength,Date.now()],tx=d.transaction(["a","m"],"readwrite");tx.objectStore("a").put({m},id);tx.objectStore("m").put(meta,id);K.set(id,meta);K.sum=(K.sum||0)+meta[0];if(K.sum>KEEP_MAX)keptTrim(K,d)}catch(e){}return m}
function recBuf(k){const id=rid(k);let q=mp3.get(id);if(!q){q=recBytes(k);mp3.set(id,q);q.catch(()=>mp3.delete(id));if(mp3.size>120)mp3.delete(mp3.keys().next().value)}return q}
async function recGet(k){const id=rid(k),h=BANK.get(id);if(h)return h;const m=await recBuf(k),O=window.OfflineAudioContext||window.webkitOfflineAudioContext,c=O?new O(1,1,24000):acGet();
 const b=await new Promise((res,rej)=>{const q=c.decodeAudioData(m.slice(0),res,rej);if(q&&q.then)q.then(res,rej)}),x=b.getChannelData(0),sr=b.sampleRate;
 // the silence at both ends goes, the pauses between the stretches are set here
 let s=0,e=x.length;while(s<e&&Math.abs(x[s])<.012)s++;while(e>s&&Math.abs(x[e-1])<.008)e--;s=Math.max(0,s-Math.round(sr*.03));e=Math.min(x.length,e+Math.round(sr*.05));if(e-s<sr*.05)throw new Error("rec empty");
 const a=Float32Array.from(x.subarray(s,e)),f=Math.min(200,a.length>>2);for(let i=0;i<f;i++){a[i]*=i/f;a[a.length-1-i]*=i/f}const v={a,sr};bankMem(id,v);return v}
const recWarm=(R,deep)=>R.forEach(x=>{(deep?recGet(x.k):recBuf(x.k)).catch(()=>{})});
// the list of what should be recorded for this person: the lesson in hand and the next one, the words to repeat, the fixed lines
function sayJobs(p,only){p=p||P();if(!p||!p.setup)return[];const out=[],have=new Set(),add=(x,l,L)=>{const R=recList(x,l,p,L);if(R)for(const r of R)if(!have.has(r.k)&&r.t.length<=260){have.add(r.k);out.push({k:r.k,lang:r.rl,v:tutor().g,t:r.t})}};
 const Ls=only?[only]:[TU.les&&TU.les.L,p.next&&p.next.les,TU.draft&&TU.draft.id===p.id&&TU.draft.les,p.after&&p.after.les].filter((x,i,a)=>x&&a.indexOf(x)===i);
 for(const L of Ls)try{lessonSay(L,p).filter(x=>x[0]!=="talk"||scripted(L)).forEach(x=>add(x[1],x[2],L))}catch(e){}
 if(!only)for(const k of ["greet","good","bye","back"])fixedSay(p,k).forEach(([x,l])=>add(x,l,null));
 return out.slice(0,400)}
let sjT=0;function sayPublish(p){if(!recOn())return;clearTimeout(sjT);sjT=setTimeout(()=>{try{const q=p&&p===P()?p:P(),j=sayJobs(q);if(!j.length)return;localStorage.setItem("pl-says-"+q.id,JSON.stringify({at:Date.now(),items:j}));if(typeof vjPublish==="function")vjPublish();recPoll()}catch(e){}},400)}
// recordings arrive within minutes: look for them while something of the next lesson is still missing, and bring them onto the device
let rpT=0,rpN=0;function recPoll(){clearTimeout(rpT);if(!recOn())return;const p=P();if(!p||!viewOn()||document.visibilityState==="hidden"){rpN=0;return}
 recIndex().then(()=>{const j=sayJobs(p),miss=j.filter(x=>!REC_.ix.has(x.k));j.filter(x=>REC_.ix.has(x.k)).slice(0,300).reduce((q,x)=>q.then(()=>recBuf(x.k).catch(()=>{})),Promise.resolve());if(miss.length&&rpN++<40)rpT=setTimeout(recPoll,50000);else rpN=0})}
const READY=new Map();
function prep(text,lang,p){const sp=speed(p,lang),vo=tutor().voice,k=bkey(text,lang,sp,vo);let e=READY.get(k);if(e)return e;e={done:false,a:null};
 e.pr=bankGet(k).then(h=>h||LIVE.synth(text,lang,sp,vo).then(async a=>{if(!a||!a.length)return null;const sr=a.sr||24000;let fx=a;try{fx=await voiceFx(a,sr)}catch(x){}bankPut(k,fx,sr,WANT.has(k));return{a:fx,sr}}))
  .then(h=>{if(!h){READY.delete(k);return null}e.a={raw:h.a,fx:h.a,sr:h.sr};e.done=true;return e.a},()=>{READY.delete(k);return null});
 READY.set(k,e);if(READY.size>32)READY.delete(READY.keys().next().value);return e}
// prepare sentences ahead so the tutor speaks without a pause; with now=true they are made ready to play at once.
// Otherwise the voice makes them when nothing is needed right now – the higher prio first, within one call in the given order.
// Recordings come by themselves when this device may write the list of recordings (family store connected). Then nothing is computed
// ahead on the phone: that took battery and memory for a voice that is clearly less natural. Only what is needed right now and has no
// recording (live conversation, corrections) is still spoken by the voice on the device – and, in a lesson that was begun before its recordings
// arrived, the sentences of this step and the next (soon).
const recComing=()=>{try{return recOn()&&!window.__TU_REC&&!!(SYNC.cfg&&SYNC.cfg()&&SYNC.cfg().token)||window.__TU_COMING===true}catch(e){return false}};
function warm(texts,lang,prio,now,p,soon){try{p=p||P();if(!texts||!p||p.mute)return;const all=[...new Set(texts.filter(Boolean))],rest=[];
  for(const x of all){const R=recHas(x,lang,p);if(R)recWarm(R,now);else rest.push(x)}
  if(!liveOK()||!rest.length||(recComing()&&!now&&!soon))return;const seen=new Set(),L=rest.flatMap(x=>devParts(x,lang,p)).filter(x=>{const k=x.l+"|"+x.t;return seen.has(k)?false:seen.add(k)});if(now){L.forEach(s=>prep(s.t,s.l,p));return}
  bankWire();const vo=tutor().voice,key=s=>bkey(s.t,s.l,speed(p,s.l),vo);if(WANT.size>4000)WANT.clear();L.forEach(s=>WANT.add(key(s)));
  kept().then(K=>{const need=L.filter(s=>{const k=key(s);return !BANK.has(k)&&!K.has(k)&&!GOT.has(k)});if(!need.length||!LIVE.make)return;
   for(let i=0,n=0;i<need.length;n++){let j=i;while(j<need.length&&need[j].l===need[i].l)j++;LIVE.make(need.slice(i,j).map(x=>x.t),need[i].l,speed(p,need[i].l),vo,(prio||1)-n*1e-5);i=j}},()=>{})}catch(e){}}
// the tutor's fixed lines for the steps of a lesson, every variant
const fixedSay=(p,key)=>{const lang=LEVELS.indexOf(p.level)>=1?p.to:p.from,v=tx(sayOf(lang,p)[key]);return (Array.isArray(v)?v:[v]).filter(x=>x!=null&&x!=="").map(x=>[String(x).replace("{n}",p.name),lang])};
function warmLines(){const p=P();if(!p)return;const by={};for(const k of ["greet","listen","check","words","practice","shadow","talk","good","bye","back"])for(const [x,l] of fixedSay(p,k))(by[l]=by[l]||[]).push(x);for(const l in by)warm(by[l],l,.4)}
// what is said after a task is solved (the same rules as in the tasks themselves)
const solSay=x=>{const ty=x.type;if(ty==="mc")return x.sayT!==undefined?x.sayT:(!x.native&&/_{3}/.test(x.q)?x.q.replace(/_{3,}/,x.opts[x.a]):"");if(ty==="gap")return x.q.replace(/_{3,}/,x.a[0]);if(ty==="order")return x.a;if(ty==="fix"||ty==="translate")return x.a[0];if(ty==="dict")return x.t;return""};
// every text the tutor says in a lesson, in the order of the lesson: [step, text, language]
function lessonSay(L,p){const out=[],to=p.to,nat=p.from,arr=x=>Array.isArray(x)?x:[],add=(s,x,l)=>{x=String(x==null?"":x).trim();if(x)out.push([s,x,l])},fixed=(s,k)=>fixedSay(p,k).forEach(([x,l])=>add(s,x,l));
 add("intro",tx((UI[nat]||UI.de).goal)+" "+L.goal,nat);
 try{srsDue(p).slice(0,4).forEach(x=>add("warm",x.t,to))}catch(e){}
 fixed("listen","listen");arr(L.dialogue&&L.dialogue.lines).forEach(x=>add("listen",x.t,to));
 fixed("check","check");fixed("check","good");
 fixed("words","words");arr(L.vocab).forEach(x=>{add("words",x.t,to);add("words",x.ex,to)});
 const g=L.grammar||{};add("grammar",(g.title?g.title+". ":"")+(g.explain||""),nat);arr(g.examples).forEach(x=>add("grammar",x.t,to));
 fixed("practice","practice");arr(L.exercises).forEach(x=>{try{add("practice",solSay(x),to)}catch(e){}});
 fixed("shadow","shadow");arr(L.shadow).forEach(x=>add("shadow",x.t,to));
 fixed("talk","talk");const rp=L.roleplay||{};add("talk",rp.opener,to);arr(rp.turns).forEach(x=>add("talk",x&&x.t,to));[rp.openerHint,...arr(rp.turns).map(x=>x&&x.hint)].forEach(x=>add("talk",x,to));arr(rp.phrases).forEach(x=>add("talk",x&&x.t,to));
 fixed("end","bye");fixed("end","back");return out}
// Make a whole lesson ahead, in its order. o.step: the step the learner is in – it and what follows come first.
// o.base: 1 for the lesson that is open or next, lower for one that is only being prepared while another is running.
const STEPSEQ=["intro","warm","listen","check","words","grammar","practice","write","shadow","talk","end"];
function warmLesson(L,p,o){o=o||{};p=p||P();if(!L||!p||p!==P()||p.mute||!(liveOK()||recOn()))return 0;let list;try{list=lessonSay(L,p)}catch(e){return 0}
 lexCur=L;try{const base=o.base||1,at=o.step?STEPSEQ.indexOf(o.step==="write"?"shadow":o.step):-1,rank=s=>STEPSEQ.indexOf(s);
 // one call per run of the same language, so the order stays; a later item is a little less urgent than the one before
 let i=0;while(i<list.length){let j=i;while(j<list.length&&list[j][2]===list[i][2]&&rank(list[j][0])===rank(list[i][0]))j++;
  const r=rank(list[i][0]),ahead=at>=0&&r>=at,pr=(ahead?base+.6:at>=0?base-.3:base)-i*.001;warm(list.slice(i,j).map(x=>x[1]),list[i][2],pr,false,p,at>=0&&(r===at||r===at+1||(at===0&&r===2)));i=j}}finally{lexCur=null}
 sayPublish(p);return list.length}
// while the voice model loads the first time, show how far it is
let vloadT=0;function voiceWatch(){if(vloadT)return;vloadT=setInterval(()=>{const el=$("tuVload");if(!el||!viewOn()){clearInterval(vloadT);vloadT=0;return}let st="";try{st=LIVE.stage()||""}catch(e){}const on=/lädt|compile|espeak/.test(st);el.hidden=!on;if(on)el.textContent=t("loadingVoice")+(/\d/.test(st)?" "+st.replace(/[^\d %]/g,"").trim():"")},700)}
// a long explanation of many stretches with a few not recorded yet: only those few are made on the device, at the same loudness
const recMost=(text,lang,p)=>{if(!recOn()||!REC_.ix.size||!liveOK())return null;const R=recList(text,lang,p);if(!R||R.length<3)return null;let n=0;for(const x of R){x.dev=!(REC_.ix.has(x.k)&&!REC_.bad.has(x.k));if(x.dev)n++}return n&&n<=R.length*.4?R:null};
async function fillIn(x,p){const e=await prep(x.t,x.l,p).pr;if(!e)throw new Error("dev");const O=window.OfflineAudioContext||window.webkitOfflineAudioContext,n=Math.ceil(e.fx.length*24000/e.sr);if(e.sr===24000||!O)return{a:e.fx,sr:e.sr};
 const c=new O(1,n,24000),b=c.createBuffer(1,e.fx.length,e.sr),s=c.createBufferSource();b.copyToChannel(Float32Array.from(e.fx),0);s.buffer=b;s.connect(c.destination);s.start(0);return{a:(await c.startRendering()).getChannelData(0),sr:24000}}
const rmsOf=a=>{let e=0,n=0;for(let i=0;i<a.length;i+=3){const v=a[i]*a[i];if(v>1e-5){e+=v;n++}}return n?Math.sqrt(e/n):0};
function evenOut(G,R){if(!R.some(x=>x.dev))return G;const L=G.filter((g,i)=>!R[i].dev).map(g=>rmsOf(g.a)).sort((a,b)=>a-b),m=L[L.length>>1];return G.map((g,i)=>{if(!R[i].dev)return g;const k=Math.min(3,Math.max(.33,m/(rmsOf(g.a)||m)));return{sr:g.sr,a:g.a.map(v=>Math.max(-.98,Math.min(.98,v*k)))}})}
// say(text, lang, {tr, sub:false, next}) – resolves when she has finished ("ok") or was interrupted ("stopped")
async function say(text,lang,o){o=o||{};text=String(text||"").trim();if(!text)return"ok";const tok=++sayTok,p=P()||{},code=codeOf(lang,p);
 if(o.sub!==false)setSub(text,o.tr);
 if(p.mute){faceState("idle");await sleep(window.__TU_FAST?10:Math.min(6000,900+text.length*45));return tok===sayTok?"ok":"stopped"}
 try{acUnlock()}catch(e){}
 const sp=speed(p,lang);
 // the natural recordings, whenever they are there. The very first sentence waits a moment for the list of recordings.
 if(recOn()&&!REC_.ix.size){await Promise.race([recIndex(),sleep(2500)]);if(tok!==sayTok)return"stopped"}
 {const R=recHas(text,lang,p)||recMost(text,lang,p);if(R){const dots=setTimeout(()=>{if(tok===sayTok)faceState("thinking")},500);if(o.next)try{const N=recHas(String(o.next),lang,p);if(N)recWarm(N,true)}catch(e){}
   const G=await Promise.race([Promise.all(R.map(x=>x.dev?fillIn(x,p):recGet(x.k))).then(G=>evenOut(G,R)).catch(()=>null),sleep(R.some(x=>x.dev)?12000:5000).then(()=>null)]);clearTimeout(dots);if(tok!==sayTok)return"stopped";
   if(G){const sr=G[0].sr,gp=R.map((x,i)=>i<R.length-1?Math.round(sr*GAPS(x,R[i+1])):0),a=new Float32Array(G.reduce((n,g,i)=>n+g.a.length+gp[i],0));let at=0;G.forEach((g,i)=>{a.set(g.a,at);at+=g.a.length+gp[i]});
    // slower only on request (tortoise), and only as far as it still sounds natural
    let rate=1;try{if(sp<1&&PEL&&PEL._ok)rate=.86}catch(e){}const ctl={};curCtl=ctl;
    if(FACE&&FMOD){try{FACE.speak(FMOD.lipTrack(R.map(x=>x.t).join(" "),lang,a,sr),()=>ctl.clock?ctl.clock():-1)}catch(e){}}faceState("speaking");TU.lastVoice="rec";
    const r=await playPCM(a,sr,{pad:PAD,fx:false,ctl,rate});if(tok!==sayTok||r==="interrupted")return"stopped";if(FACE)FACE.stopSpeaking();faceState("idle");return"ok"}
   R.forEach(x=>{if(!x.dev&&!BANK.has(rid(x.k)))REC_.bad.add(x.k)})}}
 TU.lastVoice="dev";
 if(liveOK()){voiceWatch();const PT=devParts(text,lang,p),parts=PT.map(x=>x.t),E=PT.map(x=>prep(x.t,x.l));if(o.next)try{devParts(String(o.next),lang,p).forEach(x=>prep(x.t,x.l))}catch(e){}
  let i=0,started=false;const dots=setTimeout(()=>{if(tok===sayTok&&!started)faceState("thinking")},500);
  while(i<parts.length){const a=await Promise.race([E[i].pr,sleep(i?20000:12000).then(()=>"late")]);if(tok!==sayTok){clearTimeout(dots);return"stopped"}
   // the voice is not ready in time (first download, slow phone): the device voice takes over
   if(a==="late"||(!a&&!liveOK())){clearTimeout(dots);return sayDevs(PT.slice(i),p,tok)}
   if(!a){i++;continue}
   let j=i+1;while(j<parts.length&&E[j].done)j++;                       // everything that is ready is heard without a gap
   const seg=E.slice(i,j).map(e=>e.a),sr=seg[0].sr,gp=PT.slice(i,j).map((x,q)=>q<j-i-1?Math.round(sr*GAPS(x,PT[i+q+1])):0),txt=parts.slice(i,j).join(" ");
   const cat=k=>{if(seg.length===1)return seg[0][k];const out=new Float32Array(seg.reduce((n,x,q)=>n+x[k].length+gp[q],0));let at=0;seg.forEach((x,q)=>{out.set(x[k],at);at+=x[k].length+gp[q]});return out};
   const raw=cat("raw"),fx=cat("fx"),ctl={};curCtl=ctl;clearTimeout(dots);started=true;
   if(o.sub!==false&&!o.tr&&parts.length>1&&PT.every(x=>x.l===lang))setSub(txt);
   if(FACE&&FMOD){try{FACE.speak(FMOD.lipTrack(txt,lang,raw,sr),()=>ctl.clock?ctl.clock():-1)}catch(e){}}faceState("speaking");
   const r=await playPCM(fx,sr,{pad:i?.03:PAD,fx:false,ctl});if(tok!==sayTok||r==="interrupted")return"stopped";i=j}
  clearTimeout(dots);if(FACE)FACE.stopSpeaking();faceState("idle");return"ok"}
 return sayDevs(devParts(text,lang,p),p,tok)}
// the voice of the device itself: stretch by stretch, neighbours of one language together
async function sayDevs(PT,p,tok){for(let i=0;i<PT.length;){let j=i;while(j<PT.length&&PT[j].l===PT[i].l)j++;const r=await sayDev(PT.slice(i,j).map(x=>x.t).join(" "),PT[i].l,codeOf(PT[i].l,p),speed(p,PT[i].l),tok);if(r!=="ok")return r;i=j}return"ok"}
async function sayDev(text,lang,code,sp,tok){const f=fakePcm(text,sp),t0=performance.now();if(FACE&&FMOD){try{FACE.speak(FMOD.lipTrack(text,lang,f.a,f.sr),()=>(performance.now()-t0)/1000-.15)}catch(e){}}faceState("speaking");
 await devSpeak(text,lang,code,sp);if(tok!==sayTok)return"stopped";if(FACE)FACE.stopSpeaking();faceState("idle");return"ok"}
// Lena's fixed lines: in the learner's own language at A1, in the new language from A2 (with the translation below)
function line(key){const p=P(),useTo=LEVELS.indexOf(p.level)>=1,lang=useTo?p.to:p.from;let s=tx(sayOf(lang,p)[key]);if(Array.isArray(s))s=pick(s);s=String(s).replace("{n}",p.name);
 let tr="";if(useTo){let x=tx(SAY[p.from][key]);if(Array.isArray(x))x=x[0];tr=String(x).replace("{n}",p.name)}return{text:s,lang,tr}}
const sayLine=key=>{const l=line(key);return say(l.text,l.lang,{tr:l.tr})};

/* ================= listening: the device's speech recognition, one turn at a time =================
   Lessons from the reading part: several guesses per phrase, the expected words are given as hints where the browser
   supports it, the recogniser is restarted when it stops by itself, and a blocked microphone falls back to typing. */
const SRC=window.SpeechRecognition||window.webkitSpeechRecognition;
let srBlocked=false,noPhrases=false,REC=null;
const hearOK=()=>{try{return HEAR.can(P()&&P().to)}catch(e){return false}};
const micOK=()=>hearOK()||(!!SRC&&!srBlocked);
function stopListen(){if(REC)REC.stop()}
/* The course listens with its own recogniser on the device (HEAR in index.html, ohr/hear.js), the same on phone, tablet and computer.
   Why not the phone's: it starts late and cuts off the first words, ends after every breath, is switched off for apps on the home
   screen, and writes a learner's sentence as something quite different. Here the sound is kept from the first moment (also while the
   recogniser is still loading), the text is written again from the whole recording several times a second, and what is expected
   (the sentence to repeat, the words of the lesson) decides only where the sound allows both.
   o.onState: "wait" microphone is opening · "load" recogniser is loading · "on" speak now. */
async function hearListen(o){const p=P(),lang=p.to,SR=16000,state=x=>{try{if(o.onState)o.onState(x)}catch(e){}},exp=o.expect?(Array.isArray(o.expect)?o.expect:[o.expect]).slice(0,4):null,voc=exp?null:(o.phrases||[]).slice(0,160);
 stopSay();let stop=false,M=null,B=[],n=0,off=0,seen=0,cost=0,text="",kept="",end=-1,quietEnd=false,err="";const t0=Date.now(),me=REC={stop:()=>{stop=true}};
 // when was the last sound of the voice? Loudness against the quietest moments so far. It knows at once that the learner has finished;
 // where the room is too loud for that, the place of the last word in the sound decides (tail).
 let floor=0,peak=0,voice=-1,run=0,said=0;const ear=y=>{for(let i=0;i<y.length;i+=320){let e=0;const m=Math.min(y.length,i+320);for(let k=i;k<m;k++)e+=y[k]*y[k];e=Math.sqrt(e/(m-i))+1e-6;floor=floor?(e<floor?floor+(e-floor)*.3:floor*1.004):Math.min(e,.01);peak=Math.max(peak*.9995,e);
  if(e>Math.max(floor*3,peak*.06,.0012)){run++;if(run>=2){voice=n-(y.length-m);said+=.02}}else run=0}};
 state("wait");faceState("listening");const loading=HEAR.load(lang);
 const bye=r=>{if(REC===me)REC=null;try{M&&M.stop()}catch(e){}faceState("idle");return r};
 try{M=await micOpen(y=>{B.push(y);n+=y.length;ear(y)})}catch(e){const nm=e&&e.name;const no=nm==="NotAllowedError"||nm==="SecurityError";try{console.warn("mic",nm,e&&e.message)}catch(x){}bye();TU.micErr=String(nm||e&&e.message||"?");if(!no&&!stop&&SRC&&!srBlocked)return srListen(o);return {text:"",err:no?"denied":"nomic"}}
 if(!HEAR.ready(lang)){state("load");let ok=null;loading.then(r=>{ok=r},()=>{ok=false});while(ok===null&&!stop){state("load");await sleep(200)}if(!ok){bye();return stop?{text:"",err:""}:SRC&&!srBlocked?srListen(o):{text:"",err:"nomic"}}}
 if(!stop)state("on");
 const pcm=()=>{const a=new Float32Array(n-off);let at=0,pos=0;for(const b of B){const from=Math.max(0,off-pos);if(from<b.length){a.set(from?b.subarray(from):b,at);at+=b.length-from}pos+=b.length}return a};
 const full=()=>tgT(p,(kept+" "+text).replace(/\s+/g," ").trim());
 const write=async last=>{const len=n-off;if(len<SR*.25)return;const at=n,r=await HEAR.text(pcm(),{expect:exp,vocab:voc,tol:o.tol===undefined?3:o.tol,final:!!last||voice>=0&&at-voice>SR*.3});if(r.err){err=r.err;try{console.warn("hear",err)}catch(e){}return}cost=r.ms;seen=at;const was=text;text=r.text||"";end=r.end;if(text!==was&&o.onText)try{o.onText(full())}catch(e){}};
 // the same sentence again, complete: no need to wait for a long silence
 const whole=()=>exp&&exp.some(e=>{const A=align(e,full());return A.ratio===1});
 // the suggested answer was said word for word (role-play): the learner has finished, a short silence is enough
 const asHint=()=>!exp&&o.likely&&o.likely.some(e=>words(e).length>=2&&align(e,full()).ratio===1&&words(full()).length===words(e).length);
 const quiet=(o.quietMs||1600)/1000,need=exp?Math.min(...exp.map(e=>words(e).length)):0;
 while(!stop){await sleep(110);if(REC!==me)break;const total=n/SR,seg=(n-off)/SR;
  // nothing new is being said and what was said is written down: no need to compute again
  const still=voice>=0?(n-voice)/SR:0,done=voice>=0&&seen-voice>SR*.28;
  if(!(done&&still>.28)&&(n-seen)/SR>=(still>.3?.05:Math.max(.35,cost/1000*1.1)))await write(false);if(err)break;
  const tail=!text?0:Math.max((seen-off)/SR-end,voice>=0&&seen-voice>SR*.28?(n-voice)/SR:0),more=need>=3&&words(full()).length<need*.7?1.2:0;
  // the recogniser sets a full stop or a question mark where a sentence sounds finished: then a short silence is enough
  const fin=!exp&&/[.?!]$/.test(text)&&words(text).length>=3;
  // Is somebody still speaking? At the start of a sentence the recogniser may write only «Il.» for seconds, although the voice goes on. In a
  // quiet room (the voice stands far above the background) listening then never ends; in a noisy one it waits a good deal longer.
  // (a word that was only imagined in the silence before the first sound does not count as an answer)
  const speaking=voice>=0&&(n-voice)/SR<.45||said<.2&&total<8,clear=peak>floor*12||said<.2,go=whole()||asHint();
  if(text&&!(speaking&&clear&&!go)&&tail>=(whole()?Math.min(.65,quiet):asHint()?Math.min(.8,quiet):fin&&!speaking?Math.min(1.1,quiet):quiet+more+(speaking?1.2:0))){quietEnd=true;break}
  if(!text&&!kept&&total>(o.silentMs||12000)/1000)break;if(!text&&kept&&seg>=quiet+.6)break;
  if(total>(o.maxMs||30000)/1000)break;
  // a long speech is written down piece by piece, cut at a breath
  if(!exp&&text&&((seg>11&&tail>.6)||seg>24)){await write(true);kept=(kept+" "+text).trim();text="";off=Math.max(off,n-Math.round(SR*.15));seen=n;end=-1;while(B.length&&off>B[0].length){off-=B[0].length;n-=B[0].length;seen-=B[0].length;B.shift()}}
 }
 try{M.stop()}catch(e){}if(!err&&(n-off)/SR>.3&&!(voice>=0&&seen-voice>SR*.28))await write(true);
 if(said<.1){text="";kept=""}      // nobody spoke: a word imagined in the silence is not an answer
 if(err&&!full()&&HEAR.st!=="ready"){bye();return SRC&&!srBlocked?srListen(o):{text:"",err:"nomic"}}
 return bye({text:full(),err:"",ms:Date.now()-t0})}
function listen(o){o=o||{};return hearOK()?hearListen(o):srListen(o)}
function srListen(o){o=Object.assign({},o||{});if(Array.isArray(o.expect))o.expect="";try{if(o.onState)o.onState("on")}catch(e){}return new Promise(res=>{if(!(SRC&&!srBlocked))return res({text:"",err:srBlocked?"denied":"nomic"});stopSay();let r;try{r=new SRC()}catch(e){srBlocked=true;return res({text:"",err:"nomic"})}
 r.lang=o.code;r.continuous=true;r.interimResults=true;try{r.maxAlternatives=3}catch(e){}
 if(!noPhrases&&window.SpeechRecognitionPhrase&&"phrases" in r&&o.phrases&&o.phrases.length){try{const seen=new Set(),ph=[];o.phrases.forEach(w=>{const k=w.toLowerCase();if(w.length>=3&&!seen.has(k)&&ph.length<80){seen.add(k);ph.push(new SpeechRecognitionPhrase(w,3))}});r.phrases=ph}catch(e){noPhrases=true}}
 /* What was heard. "cur" is the recogniser's current list of results, read as a whole every time (so a result that is sent again,
    or grows, is never counted twice). "kept" are the stretches before it. Phones begin a new list after every pause – some end
    the recognition (onend, then it is started again), an iPhone often just lets the text begin again inside the same recognition.
    Neither may wipe what was said before: a list that starts over is set aside first. Listening only ends after real silence;
    a sentence that is being repeated and is clearly not finished gets more patience. */
 const kept=[];let cur="",open=false,finSeen="",done=false,last=0,lastFinal=0,timer=0,restarts=0;const t0=Date.now(),maxMs=o.maxMs||30000,quiet=o.quietMs||2000,fq=o.finalMs||Math.min(quiet,1000),need=o.expect?words(o.expect).length:0;
 // two stretches side by side: words said twice at the seam (the recogniser repeats them, or the learner starts the phrase again) count once
 const join=(a,b)=>{if(!a)return b;if(!b)return a;const A=a.split(" "),B=b.split(" "),wa=words(a),wb=words(b);if(wa.length!==A.length||wb.length!==B.length)return a+" "+b;for(let k=Math.min(wa.length,wb.length);k>0;k--){if(wa.slice(-k).join(" ")===wb.slice(0,k).join(" "))return k===B.length?a:a+" "+B.slice(k).join(" ")}return a+" "+b};
 const text=()=>[...kept,cur].reduce((x,y)=>join(x,String(y||"").replace(/\s+/g," ").trim()),"");
 const short=()=>need>=3&&words(text()).length<need*.7;
 const over=n=>{if(!text())return false;const more=short()?2600:0;return (last&&n-last>Math.max(quiet,more))||(lastFinal&&!open&&n-lastFinal>Math.max(fq,more))};
 // does the list start over? Only after a pause (while someone speaks, results follow each other quickly and are corrections):
 // clearly shorter than before, or entirely different words
 const fresh=(a,b,gap)=>{if(!a||!b||gap<800)return false;const A=words(a),B=words(b);if(!A.length||!B.length)return false;let same=0;while(same<A.length&&same<B.length&&A[same]===B[same])same++;
  if(same===A.length)return false;return B.length<=A.length-2||B.length*2<=A.length||(same===0&&!B.some(w=>A.includes(w)))};
 // of several guesses take the one closest to what is expected (repeating a sentence); otherwise the recogniser's first
 const best=alts=>{if(!o.expect||alts.length<2)return alts[0].transcript;let bi=0,bs=-1;for(let a=0;a<alts.length;a++){const s=align(o.expect,alts[a].transcript).ratio+(a===0?.001:0);if(s>bs){bs=s;bi=a}}return alts[bi].transcript};
 const finish=err=>{if(done)return;done=true;clearInterval(timer);REC=null;try{r.onend=null;r.onresult=null;r.onerror=null;r.stop()}catch(e){}faceState("idle");res({text:text(),err:err||""})};
 r.onresult=e=>{let f="",it="";for(let i=0;i<e.results.length;i++){const R=e.results[i];if(!R||!R.length)continue;const tr=String(best(R)||"").replace(/\s+/g," ").trim();if(R.isFinal)f=join(f,tr);else it=(it+" "+tr).trim()}
  const n=Date.now(),next=join(f,it);if(fresh(cur,next,last?n-last:0))kept.push(cur);cur=next;open=!!it;if(f&&f!==finSeen){finSeen=f;lastFinal=n}last=n;if(o.onText)try{o.onText(text())}catch(x){}};
 r.onerror=e=>{const c=e.error;if(c==="phrases-not-supported"&&!noPhrases){noPhrases=true;return}
  if(c==="not-allowed"||c==="service-not-allowed"){srBlocked=true;finish("denied")}else if(c==="language-not-supported")finish("lang");else if(c==="audio-capture")finish("nomic")};
 // phones end the recognition after every short pause: keep listening until the learner has really been quiet (thinking pauses are normal)
 r.onend=()=>{if(done)return;if(cur){kept.push(cur);cur=""}open=false;finSeen="";const n=Date.now();if(over(n))return finish();if(n-t0<maxMs&&restarts++<12){try{r.start()}catch(e){finish(text()?"":"nomic")}}else finish()};
 timer=setInterval(()=>{const n=Date.now();if(over(n)||n-t0>maxMs)finish()},120);
 REC={stop:()=>finish()};faceState("listening");try{r.start()}catch(e){finish("nomic")}})}

/* ================= adapting to the learner =================
   Three loops keep every learner at the edge of what they can do (Vygotsky's zone of proximal development; ~80 % success is the target):
   – inside a lesson: two misses in a row switch support on (hints shown, slower speech); four right in a row switch it off
   – between lessons: the results set a dial (−2 … +2) that makes the next lesson easier or harder, and say whether a goal is repeated
   – between levels: finishing a level, or clearly outgrowing it, moves the learner up; sustained difficulty offers a step back */
const SK=["listen","vocab","grammar","write","speak"];
function skillAdd(p,k,score,w){if(!(score>=0))return;const s=p.sk[k]||(p.sk[k]={v:score,n:0});const a=Math.min(.5,(w||1)*.3);s.v=s.n?s.v*(1-a)+score*a:score;s.n++}
const skillV=(p,k)=>p.sk[k]&&p.sk[k].n?p.sk[k].v:null;
function weakest(p){let w=null,wv=2;for(const k of SK){const v=skillV(p,k);if(v!==null&&v<wv){wv=v;w=k}}return wv<.72?w:null}
/* ---- help with writing whole sentences ----
   A new language is first recognised, then put together from given words, and only then recalled freely. Asking a beginner to
   write a whole sentence from memory overloads working memory and discourages, so the help is there at the start and fades:
     0  a sentence is built from word cards (the first three goals of A1) – nothing has to be remembered letter by letter
     1  a sentence is written; the words can be shown, and come by themselves on a second try (the rest of A1, and A2)
     2  a sentence is written without help (B1 and above)
   The stage follows the learner (p.hs, −2 … +2): whoever writes the sentences alone moves on earlier, whoever misses most of
   them gets more help again. Lessons that went very well or badly altogether (dial +2 / −2) move it one stage too. */
const helpBase=p=>{const li=lvI(p);return li<=0?(p.unit<3?0:1):li===1?1:2};
function helpStage(p){p=p||P();if(!p)return 2;return Math.max(0,Math.min(2,helpBase(p)+(p.hs||0)+(p.dial>=2?1:p.dial<=-2?-1:0)))}
// after a lesson. w = {n: sentences that had to be produced, ok: right at the first go, own: of those, written without the words}
function helpAfter(p,w){if(!w||!(w.n>=2))return 0;const s=helpStage(p),r=w.ok/w.n,d=r<.5&&s>0?-1:r>=.8&&w.own>=2&&s<2?1:0;p.hs=Math.max(-2,Math.min(2,(p.hs||0)+d));return d}
// what the lesson writer is told about it
const HELPN=["START OF THE LANGUAGE: the learner cannot yet recall or spell words of this language from memory. Introduce exactly 6 new vocabulary items. Every exercise sentence is made only of words that occur in this lesson's dialogue or vocabulary (plus names). At most 2 \"translate\" exercises, each ONE main clause of at most 5 words – the learner builds it from word cards. Dialogue turns have at most 6 words. The \"write\" task can be solved by combining and completing chunks from the vocabulary (the learner sees them as building blocks), and its model is 2 very short sentences.",
 "EARLY LEARNER: every \"translate\" exercise is ONE main clause of at most 7 words and uses only words from this lesson or from the words already met. The \"write\" task can be solved with this lesson's chunks.",""];
const DIAL={"-2":"The learner found the last lessons hard. Make this lesson clearly easier: sentences at the short end, only 6 new words, mostly recognition exercises (mc, order), a helpful hint on every gap, and reuse words the learner already met.",
 "-1":"The learner needed some help recently. Keep this lesson gentle: short sentences, 7 new words, hints on the gaps, more mc and order than translate.",
 "0":"The learner is coping well. Standard difficulty for this level.",
 "1":"The learner is doing very well. Make this lesson a little more demanding: slightly longer dialogue turns, more production (gap without giving the answer away, fix, translate) than recognition.",
 "2":"The learner finds this level easy. Stretch them towards the next level: richer vocabulary, longer turns, production exercises dominate, and let one structure of the next level appear naturally in the dialogue (without explaining it)."};
const SKEN={listen:"listening comprehension",vocab:"vocabulary",grammar:"grammar",write:"writing and spelling",speak:"speaking"};
// after a lesson: update the dial, decide whether the goal is repeated, and whether a change of level should be offered
function afterLesson(p,acc){const out={acc,pass:acc>=.7,move:"",offer:""};p.rec.push(Math.round(acc*100)/100);if(p.rec.length>6)p.rec.shift();
 const d0=p.dial;if(acc>=.9)p.dial=Math.min(2,p.dial+1);else if(acc<.6)p.dial=Math.max(-2,p.dial-1);else if(acc>=.75&&p.dial<0)p.dial++;
 out.move=p.dial>d0?"harder":p.dial<d0?"easier":"";
 const key=p.level+":"+p.unit,u=p.units[key]||(p.units[key]={n:0,best:0});u.n++;u.best=Math.max(u.best,acc);
 // a goal that was not reached is practised once more in a new situation; after the second try the course moves on and recycles the errors
 if(out.pass||u.n>=2){p.unit++;out.next=true}else out.repeat=true;
 const li=LEVELS.indexOf(p.level),last3=p.rec.slice(-3),est=p.est.slice(-3);
 if(p.unit>=8){if(li<LEVELS.length-1){p.level=LEVELS[li+1];p.unit=0;p.dial=Math.min(p.dial,0);p.rec=[];out.levelUp=p.level}else p.unit=7}
 else if(li<LEVELS.length-1&&last3.length===3&&last3.every(x=>x>=.9)&&p.dial===2&&est.filter(x=>LEVELS.indexOf(x)>li).length>=2)out.offer="up";
 else if(li>0&&last3.length===3&&last3.every(x=>x<.55)&&p.dial===-2)out.offer="down";
 p.lv0=false;return out}
function setLevel(p,lv){p.after=null;p.level=lv;p.unit=0;p.dial=0;p.hs=0;p.rec=[];p.est=[];p.next=null;p.lv0=false}
// how the learner copes in a conversation, turn by turn
function copeNote(k){const c=k.cope.slice(-3);if(c.length<2)return"";const hard=c.filter(x=>x==="hard").length,easy=c.filter(x=>x==="easy").length;
 if(hard>=2)return"ADAPT NOW: the learner is struggling. Use very short, simple sentences, speak about concrete things, and ask yes/no or either-or questions.";
 if(easy>=2)return"ADAPT NOW: the learner copes easily. Raise the level a little: ask open questions, ask for reasons and details, use slightly richer language.";return""}

/* ================= Claude ================= */
const hasKey=()=>{try{return !STANDALONE||!!plKey()}catch(e){return true}};
const bad=m=>Object.assign(new Error(m||"bad answer"),{code:"invalid_json"});
let askErr=null;
async function ask(prompt,o){if(typeof sample==="undefined"||!sample)throw askErr=Object.assign(new Error("no claude"),{code:"no_key"});try{const j=await sample.json(prompt,o||{});askErr=null;return j}catch(e){askErr=e;throw e}}
// why it did not work, in the learner's own language (e: the error, otherwise the last one)
const whyFail=e=>{const c=(e||askErr||{}).code;return t({no_key:"needKey",bad_key:"errKey",credit:"errCredit",network:"errNet",rate_limited:"errBusy"}[c]||"errLoad")};
const LVRULE={A1:"present tense, only the most common 500 words, sentences of 4–7 words, concrete everyday things, speak like to a beginner",A2:"simple past and future allowed, about 1000 common words, sentences up to 10 words",B1:"natural everyday language with some subordinate clauses, common idioms made clear by context",B2:"natural, nuanced language with idiomatic expressions and varied structures"};
const WLEN={A1:[8,"2–3 short sentences"],A2:[20,"4–5 sentences"],B1:[45,"a short paragraph of about 60 words"],B2:[80,"a structured text of about 110 words"]};
// the learner's own language as this app writes it, and how the learner is addressed
const NAT={de:"German as it is written in Switzerland (always ss, never ß; quotation marks « »)",fr:"French",pt:"Portuguese (European spelling)",en:"English (British spelling)"};
const DU={de:"du",fr:"tu",pt:"tu",en:"you"};
const TN=()=>tutor().name,TW=()=>tutor().g==="m"?"a man":"a woman";
const who=p=>`${p.name}, ${p.kid?"a child of about 11–13 in Switzerland":"an adult"}; native language ${LNEN[p.from]}; learning ${VARN[p.to][va(p)]}; CEFR level ${p.level}${p.lv0&&p.level==="A1"?" (complete beginner)":""}${p.why?"; learns for: "+p.why:""}${p.interests?"; interests: "+p.interests:""}`;
const state=p=>{const sk=SK.map(k=>skillV(p,k)===null?"":SKEN[k]+" "+Math.round(skillV(p,k)*100)+"%").filter(Boolean).join(", "),w=weakest(p);
 return `ADAPTATION: ${DIAL[String(p.dial)]}${sk?` Success so far: ${sk}.`:""}${w?` Weakest area: ${SKEN[w]} – give it extra, well-supported practice in this lesson.`:""}`};
// what "correct" means, said in every prompt that writes teaching material
const QM={de:"« »",fr:"« »",pt:"« »",en:"“ ”"};
const QUAL=p=>{const ui=LNEN[p.from],tg=LNEN[p.to],vn=VARN[p.to][va(p)];return `LANGUAGE QUALITY – nothing may reach the learner with a mistake in it: all ${tg} is correct, natural ${vn} (spelling with every accent and capital letter, grammar, agreement) and never mixes in forms or words of another variety of ${tg}. Everything in ${ui} is correct ${NAT[p.from]} and addresses the learner as «${DU[p.from]}». Every translation says exactly what the ${tg} says: same meaning, same person, same tense, nothing added or left out.
READ ALOUD: the ${ui} texts are spoken by a voice that switches to a native ${tg} pronunciation for quoted words. So wherever a ${ui} text (goal, explain, tip, why, hint, task, scene) contains a ${tg} word, form or example, put exactly those ${tg} words in quotation marks ${QM[p.from]}, and use quotation marks for nothing else (a ${ui} translation stands without them). Never use the learner's own name or private details (surname, employer, address) in any text.`};
const EXTYPES=(ui,tg)=>`{"type":"mc","q":"<${tg} sentence with ___>","opts":["","",""],"answer":"<the one correct option, copied exactly from opts>","why":"<${ui}, one sentence>"}
{"type":"gap","q":"<${tg} sentence with exactly one ___>","a":["<answer>","<every other answer that is also correct here>"],"hint":"<${ui}: the base form or the meaning of the missing word – never the answer itself>","why":"<${ui}, one sentence>"}
{"type":"order","a":"<correct ${tg} sentence of 4–8 words, without a comma>","alt":["<every other correct order of exactly the same words, if there is one>"],"n":"<${ui} meaning>"}
{"type":"fix","q":"<${tg} sentence with exactly ONE typical learner error in the lesson's grammar>","a":["<the corrected sentence>","<another fully correct version, if there is one>"],"why":"<${ui}: what was wrong>"}
{"type":"translate","n":"<${ui} sentence>","a":["<${tg} model answer>","<alternative>"],"why":"<${ui}: the point to watch>"}
Rules: in "mc" exactly one option is correct and every other option is clearly wrong in this sentence (not merely less usual); in "gap" there is exactly one blank ___ and "a" holds every word that is correct there – if many words would fit, change the sentence until only the intended ones do; in "fix" every word except the error stays the same.`;
// A lesson is written in three parts, so that it can begin after the first: «core» (dialogue, words, grammar), then at the same time «ex» (the
// exercises) and «rest» (writing, repeating, role-play). Without a part the prompt asks for the whole lesson. ref: the core, for the other two
const LPART={core:["title","goal","dialogue","check","vocab","grammar"],ex:["exercises"],rest:["write","shadow","roleplay"]};
function lessonPrompt(p,part,ref){const want=x=>!part||part===x,ui=LNEN[p.from],tg=LNEN[p.to],vn=VARN[p.to][va(p)],lv=p.level,u=p.unit,nEx=p.mins<=5?5:p.mins<=10?7:p.mins<=15?9:11;
 const known=(p.srs||[]).slice(-40).map(x=>x.t).join("; "),weak=(p.errs||[]).slice(-6).map(x=>x.better+(x.why?" ("+x.why+")":"")).join(" | "),times=((p.units||{})[lv+":"+u]||{}).n||0;
 return `You are an expert ${tg} teacher writing one lesson for a self-study app in which a tutor speaks with the learner. The lesson trains all skills: listening, vocabulary, grammar, writing and speaking.
LEARNER: ${who(p)}.
UNIT ${u+1} of 8 at ${lv}: "${UNITS[lv][u][3]}". Grammar focus of this unit: ${GRAM[p.to][lv][u]}. Take the ONE structure from it that is most useful for the unit's goal as this lesson's grammar point.${times?` The learner has done this unit ${times} time(s) before without reaching the goal: use a NEW situation, new sentences and new exercises on the same goal, and explain the grammar from a different angle.`:""}
${state(p)}${HELPN[helpStage(p)]?"\n"+HELPN[helpStage(p)]:""}
${known?`Words already met (reuse some naturally, do not present them as new): ${known}.`:""}
${weak?`Earlier mistakes to recycle gently inside the exercises: ${weak}.`:""}
PRINCIPLES: understandable input slightly above the learner's level; high-frequency words; every dialogue line must be reusable in real life; exactly one grammar point, explained briefly and concretely with a clear pattern, contrasted with ${ui} where that helps; the exercises practise what the dialogue and the grammar introduced, going from recognising to producing; the level is ${lv}: ${LVRULE[lv]}. ${p.kid?"Topics, names and humour a 12-year-old enjoys; nothing about romance, alcohol, violence or frightening things.":"Adult everyday, travel and work situations."} The same people with the same names appear throughout the lesson.
THE TUTOR who speaks with the learner is called ${TN()} and is ${TW()}: in the role-play the tutor plays ${tutor().g==="m"?"a male":"a female"} character, and the tutor's lines (the opener) use the forms ${TW()} uses; where a text mentions the tutor, it says ${TN()}.
${QUAL(p)}
Explanations, translations, questions about the text, hints and reasons are written in ${ui}. The material to learn is written in ${tg}.
${ref?`THE FIRST PART OF THIS LESSON is written already. What you write now belongs to it: the same people, words and grammar point, nothing that contradicts it.
${listing(ref)}
`:""}Return JSON in exactly this shape (no markdown, no comments)${part?" – only this part of the lesson, nothing else":""}:
{${[want("core")&&`"title":"<lesson title in ${ui}>","goal":"<in ${ui}: the words that complete the sentence «${UI[p.from].goal} …» correctly, written as the continuation of that sentence and ending with a full stop>",
"dialogue":{"scene":"<one sentence in ${ui}: who is talking, where>","lines":[{"who":"<first name>","t":"<${tg}>","n":"<${ui}>"}]},
"check":[{"q":"<question about the dialogue, in ${ui}>","opts":["<${ui}>","<${ui}>","<${ui}>"],"answer":"<the one correct option, copied exactly from opts>"}],
"vocab":[{"t":"<${tg} word or chunk; nouns with their article>","n":"<${ui}>","ex":"<short ${tg} example sentence>"}],
"grammar":{"title":"<${ui}>","explain":"<2–4 short sentences in ${ui}>","pattern":[["<${ui} label or ${tg} form>","<${tg} form>"]],"examples":[{"t":"<${tg}>","n":"<${ui}>"}],"tip":"<one memory hook in ${ui}>"}`,want("ex")&&`"exercises":[<the exercise objects described below>]`,want("rest")&&`"write":{"task":"<${ui}: a small real-life writing task that uses this lesson's language, e.g. a message, a note, a short description>","model":"<a good ${tg} answer: ${WLEN[lv][1]}>"},
"shadow":[{"t":"<${tg} sentence from the lesson, 4–9 words>","n":"<${ui}>"}],
"roleplay":{"scene":"<${ui}: the situation, who the learner is, who the tutor plays>","goals":["<${ui}>","<${ui}>","<${ui}>"],"phrases":[{"t":"<${tg}>","n":"<${ui}>"}],"opener":"<the tutor's first line in ${tg}; it ends with a question>","openerN":"<${ui}>","openerHint":"<what the learner could answer, in ${tg}>","turns":[{"t":"<${tg}: the tutor's next line – one short reaction, then one question>","n":"<${ui}>","hint":"<${tg}: a possible answer of 2–7 words>"}]}`].filter(Boolean).join(",\n")}}
Sizes: ${[want("core")&&`dialogue 6–8 short turns between two speakers; check 2 questions that can be answered from the dialogue alone; vocab 6–10 items as the notes above say (default 8); grammar "pattern" is a small table of 3–6 rows with 2 columns that shows the forms at a glance; grammar 3 examples`,want("rest")&&`shadow 3 sentences; roleplay 3 goals, 4 phrases and exactly 5 "turns": the tutor's lines after the opener, spoken one after the other. They are recorded before the conversation, so each must fit whatever the learner has just answered to the line before (react in general terms, never repeat or assume a detail), lead naturally through the three goals, and stay in the role; the last one says goodbye, asks nothing, and its hint is empty`,want("ex")&&`exercises exactly ${nEx}, ordered from easy to hard, at least ${Math.max(3,Math.round(nEx*.6))} of them on the grammar point, using these types (each type at least once):
${EXTYPES(ui,tg)}`].filter(Boolean).join("; ")}
Before you answer, read every ${tg} sentence once more as a native speaker of ${vn} would${want("ex")?", and solve every exercise once more as a strict examiner would":""}.`}
// the same shapes as schemas for the interface: every field is required, nothing else can come
const SC=(()=>{const s={type:"string"},l=items=>({type:"array",items}),o=(...k)=>{const p={};for(const x of k)if(Array.isArray(x))p[x[0]]=x[1];else p[x]=s;return{type:"object",properties:p,required:Object.keys(p),additionalProperties:false}},tn=o("t","n");
 return{core:o("title","goal",["dialogue",o("scene",["lines",l(o("who","t","n"))])],["check",l(o("q",["opts",l(s)],"answer"))],["vocab",l(o("t","n","ex"))],["grammar",o("title","explain",["pattern",l(l(s))],["examples",l(tn)],"tip")]),
  ex:o(["exercises",l(o(["type",{type:"string",enum:["mc","gap","order","fix","translate"]}],"q",["opts",l(s)],"answer",["a",l(s)],["alt",l(s)],"n","hint","why"))]),
  rest:o(["write",o("task","model")],["shadow",l(tn)],["roleplay",o("scene",["goals",l(s)],["phrases",l(tn)],"opener","openerN","openerHint",["turns",l(o("t","n","hint"))])])}})();
const S_=x=>typeof x==="string"?x.trim():"",A_=x=>Array.isArray(x)?x:[];
// a multiple-choice item: the correct option is named by its text (a number only counts where no text is given); null if the item is not sound
function mcOf(x){const q=S_(x&&x.q),opts=A_(x&&x.opts).map(S_).filter(Boolean);if(!q||opts.length<2||new Set(opts.map(o=>o.replace(/\s+/g," "))).size!==opts.length)return null;
 let a=-1;if(typeof x.answer==="string"&&x.answer.trim()){const w=x.answer.trim();a=opts.indexOf(w);if(a<0)a=opts.findIndex(o=>norm(o)===norm(w)&&norm(w))}else if(/^\d+$/.test(String(x.a)))a=+x.a;
 return a>=0&&a<opts.length?{q,opts,a}:null}
function fixEx(list){const out=[],uniq=a=>[...new Set(a)];
 for(const x of A_(list)){const ty=S_(x&&x.type);
  if(ty==="mc"){const m=mcOf(x);if(m)out.push({type:"mc",q:m.q.replace(/_{3,}/g,"___"),opts:m.opts,a:m.a,why:S_(x.why),lv:S_(x.lv)})}
  else if(ty==="gap"){const q=S_(x.q).replace(/_{3,}/g,"___"),a=uniq(A_(x.a).map(S_).filter(Boolean));let hint=S_(x.hint);if(a.some(y=>norm(y)===norm(hint)))hint="";
   if((q.match(/___/g)||[]).length===1&&a.length)out.push({type:"gap",q,a,hint,why:S_(x.why)})}
  else if(ty==="order"){const a=S_(Array.isArray(x.a)?x.a[0]:x.a),w=a.replace(/[.!?…]+$/,"").split(/\s+/).filter(y=>/[\p{L}\p{N}]/u.test(y)),key=s=>words(s).sort().join(" ");
   if(w.length>=3&&w.length<=10)out.push({type:"order",a,alt:uniq(A_(x.alt).map(S_).filter(y=>y&&norm(y)!==norm(a)&&key(y)===key(a))),n:S_(x.n),w})}
  else if(ty==="fix"){const q=S_(x.q),a=uniq(A_(x.a).map(S_).filter(Boolean));if(q&&a.length&&!a.some(y=>norm(y)===norm(q)))out.push({type:"fix",q,a,why:S_(x.why)})}
  else if(ty==="translate"){const a=uniq(A_(x.a).map(S_).filter(Boolean));if(S_(x.n)&&a.length)out.push({type:"translate",n:S_(x.n),a,why:S_(x.why)})}}
 return out}
function fixLesson(j,part){if(!j||typeof j!=="object")return null;
 const d=j.dialogue||{},g=j.grammar||{},rp=j.roleplay||{},w=j.write||{},L={title:S_(j.title),goal:S_(j.goal),dialogue:{scene:S_(d.scene),lines:A_(d.lines).map(x=>({who:S_(x&&x.who),t:S_(x&&x.t),n:S_(x&&x.n)})).filter(x=>x.t)},
  check:A_(j.check).map(mcOf).filter(Boolean).map(m=>({type:"mc",q:m.q,opts:m.opts,a:m.a})),
  vocab:A_(j.vocab).map(x=>({t:S_(x&&x.t),n:S_(x&&x.n),ex:S_(x&&x.ex)})).filter((x,i,a)=>x.t&&x.n&&a.findIndex(y=>norm(y.t)===norm(x.t))===i),
  grammar:{title:S_(g.title),explain:S_(g.explain),pattern:A_(g.pattern).map(r=>A_(r).map(S_).slice(0,3)).filter(r=>r.length>=2&&r[0]).slice(0,7),examples:A_(g.examples).map(x=>({t:S_(x&&x.t),n:S_(x&&x.n)})).filter(x=>x.t),tip:S_(g.tip)},
  exercises:fixEx(j.exercises),write:{task:S_(w.task),model:S_(w.model)},shadow:A_(j.shadow).map(x=>({t:S_(x&&x.t),n:S_(x&&x.n)})).filter(x=>x.t).slice(0,4),
  roleplay:{scene:S_(rp.scene),goals:A_(rp.goals).map(S_).filter(Boolean),phrases:A_(rp.phrases).map(x=>({t:S_(x&&x.t),n:S_(x&&x.n)})).filter(x=>x.t),opener:S_(rp.opener),openerN:S_(rp.openerN),openerHint:S_(rp.openerHint),turns:A_(rp.turns).map(x=>({t:S_(x&&x.t),n:S_(x&&x.n),hint:S_(x&&x.hint)})).filter(x=>x.t).slice(0,7)}};
 if(j.chk&&typeof j.chk==="object")L.chk=j.chk;if(typeof j.tu==="string")L.tu=j.tu;if(j.pre)L.pre=1;
 if(j.open)L.open=j.open;const C=L.dialogue.lines.length>=3&&L.vocab.length>=3,E=L.exercises.length>=3;
 return (part==="core"?C:part==="ex"?E:part==="rest"?L.shadow.length&&L.roleplay.opener:C&&E)?L:null}
// rules that need no second opinion (see natT and tgT above): applied to every text Claude wrote for a lesson or an exercise
function lintLesson(p,L){const n=s=>natT(p,s),g=s=>tgT(p,s),pair=x=>({t:g(x.t),n:n(x.n)});
 const ex=x=>{const o=Object.assign({},x);if(o.why)o.why=n(o.why);if(o.hint)o.hint=n(o.hint);
  if(o.type==="mc"){o.q=g(o.q);o.opts=o.opts.map(g)}else if(o.type==="gap"||o.type==="fix"){o.q=g(o.q);o.a=o.a.map(g)}else if(o.type==="order"){o.a=g(o.a);o.alt=(o.alt||[]).map(g);o.n=n(o.n)}else if(o.type==="translate"){o.n=n(o.n);o.a=o.a.map(g)}return o};
 const out={exercises:(L.exercises||[]).map(ex)};if(L.title===undefined)return out;
 const G=L.grammar,R=L.roleplay,stem=UI[p.from].goal;let goal=n(L.goal).replace(/^[….\s]+/,"");if(goal.toLowerCase().startsWith(stem.toLowerCase()))goal=goal.slice(stem.length).replace(/^[\s,:…]+/,"");if(goal&&!/[.!?…]$/.test(goal))goal+=".";
 return Object.assign(out,{title:n(L.title).replace(/[.:]$/,""),goal,dialogue:{scene:n(L.dialogue.scene),lines:L.dialogue.lines.map(x=>({who:tidy(x.who),t:g(x.t),n:n(x.n)}))},
  check:L.check.map(x=>Object.assign({},x,{q:n(x.q),opts:x.opts.map(n)})),vocab:L.vocab.map(x=>({t:g(x.t),n:n(x.n),ex:g(x.ex)})),
  grammar:{title:n(G.title),explain:n(G.explain),pattern:G.pattern.map(r=>r.map(c=>mixT(p,c))),examples:G.examples.map(pair),tip:n(G.tip)},
  write:{task:n(L.write.task),model:g(L.write.model)},shadow:L.shadow.map(pair),roleplay:{scene:n(R.scene),goals:R.goals.map(n),phrases:R.phrases.map(pair),opener:g(R.opener),openerN:n(R.openerN||""),openerHint:g(R.openerHint||""),turns:(R.turns||[]).map(x=>({t:g(x.t),n:n(x.n),hint:g(x.hint)}))},chk:L.chk,tu:L.tu})}

/* ---- the second check ----
   Whatever Claude writes for learning – a lesson, a placement test, a set of exercises – is proofread by a second pass before the
   learner sees it. The second pass is a strict proofreader who solves every exercise without the key. It returns only what has to
   change, addressed by the path of the item; a fault that cannot be repaired removes the item. Without this check nothing is offered. */
const rawEx=x=>{const o=JSON.parse(JSON.stringify(x));delete o.w;if(Array.isArray(o.opts)){o.answer=o.opts[o.a];delete o.a}return o};   // the right option is named by its text, never by a number
function toRaw(L){const r=JSON.parse(JSON.stringify(L));if(r.check)r.check=r.check.map(rawEx);r.exercises=(r.exercises||[]).map(rawEx);return r}
function listing(r){const out=[],add=(k,v)=>out.push(k+": "+JSON.stringify(v));
 if(r.title!==undefined&&r.dialogue){add("title",r.title);add("goal",r.goal);add("dialogue.scene",r.dialogue.scene);r.dialogue.lines.forEach((x,i)=>add(`dialogue.lines[${i}]`,x));r.check.forEach((x,i)=>add(`check[${i}]`,x));r.vocab.forEach((x,i)=>add(`vocab[${i}]`,x));add("grammar",r.grammar)}
 r.exercises.forEach((x,i)=>add(`exercises[${i}]`,x));
 if(r.write){add("write",r.write);r.shadow.forEach((x,i)=>add(`shadow[${i}]`,x));add("roleplay",r.roleplay)}
 return out.join("\n")}
function reviewPrompt(p,raw,kind,ref){const ui=LNEN[p.from],tg=LNEN[p.to],vn=VARN[p.to][va(p)],what=kind==="lesson"?"lesson":kind==="placement"?"placement test":"set of grammar exercises";
 return `You are the second teacher: a strict proofreader who is a native speaker of ${vn} and also writes flawless ${NAT[p.from]}. A colleague wrote the ${what} below for this learner: ${who(p)}. Nothing may reach the learner with a mistake in it. Check every line:
1. ${tg} text: spelling (accents, capital letters, apostrophes, hyphens), grammar, agreement, word order, and whether a native speaker of ${vn} would really say it this way. It is ${vn} throughout – no forms or words of another variety of ${tg}.
2. ${ui} text: correct ${NAT[p.from]}, addressing the learner as «${DU[p.from]}»; every translation says exactly what the ${tg} says (same meaning, same person, same tense, nothing added or left out). Every ${tg} word or form inside a ${ui} text stands in quotation marks ${QM[p.from]}, and nothing else does.
3. Grammar explanation and table: factually right, not misleading, and in agreement with the examples.
4. Every exercise – solve it yourself first, without looking at the key:
 – "mc": the given answer is correct, and every other option is clearly wrong in this sentence.
 – "gap": every word that is correct in the blank is listed in "a". If a word that is not listed would also be correct, add it; if many would fit, rewrite the sentence so that only the listed ones do. The hint is true and is not the answer itself.
 – "order": the sentence is correct; "alt" lists every other correct order of exactly the same words, and nothing else.
 – "fix": "q" contains exactly one error; every sentence in "a" is fully correct.
 – "translate": "a" lists the most natural translations of "n"; all of them are correct.
5. Questions about the dialogue can be answered from the dialogue alone, and only the given answer is right.${kind==="lesson"?`
6. The level is ${p.level} (${LVRULE[p.level]}); the same people have the same names throughout${p.kid?"; everything suits a child of about 12":""}.`:kind==="placement"?`
6. Each item really tests its level ("lv"), and a learner below that level cannot guess the answer from the sentence.`:""}
${ref?`FOR REFERENCE – the first part of the same lesson, checked already. Where the material disagrees with it, the reference is right. Return no changes for the reference.
${listing(ref)}
`:""}Change only what is wrong and leave everything that is correct exactly as it is. Do not rephrase for taste.
THE MATERIAL – one item per line, as path: value
${listing(raw)}
Return JSON only: {"changes":[{"path":"<a path exactly as above>","value":<the complete corrected value in the same shape; null removes an item of check, vocab, exercises or shadow that cannot be repaired>,"why":"<English, a few words>"}]}
If everything is correct, return {"changes":[]}.`}
// applies the proofreader's corrections to the material; returns how many were applied. A path names a whole item
// ("exercises[2]", "grammar") or one field of it ("dialogue.lines[1].t", "exercises[2].a"); what does not exist is ignored
function applyChanges(raw,changes){const del=[];let n=0;
 for(const c of A_(changes).slice(0,60)){const path=String(c&&c.path||"").trim();if(!/^[a-z]+(\.[a-z]+|\[\d+\])*$/i.test(path)||c.value===undefined)continue;
  const tok=path.match(/[a-z]+|\[\d+\]/gi).map(x=>x[0]==="["?+x.slice(1,-1):x);let host=raw,ok=true;
  for(const k of tok.slice(0,-1)){host=host==null?undefined:host[k];if(host===null||typeof host!=="object"){ok=false;break}}
  const key=tok[tok.length-1];if(!ok||host[key]===undefined||(Array.isArray(host)&&(typeof key!=="number"||key>=host.length)))continue;const old=host[key];
  if(c.value===null){if(tok.length===2&&typeof key==="number"&&["check","vocab","exercises","shadow"].includes(tok[0])&&!del.some(d=>d[0]===host&&d[1]===key)){del.push([host,key]);n++}continue}
  if(typeof c.value!==typeof old||Array.isArray(c.value)!==Array.isArray(old))continue;
  if(old&&typeof old==="object"&&!Array.isArray(old)){for(const f of ["lv","type"])if(old[f]&&!c.value[f])c.value[f]=old[f]}
  host[key]=c.value;n++}
 del.sort((x,y)=>y[1]-x[1]).forEach(d=>d[0].splice(d[1],1));return n}
async function secondCheck(p,raw,kind,ref){const j=await ask(reviewPrompt(p,raw,kind,ref),{maxTokens:6000,effort:"medium"});if(!j||!Array.isArray(j.changes))throw bad();return applyChanges(raw,j.changes)}
// one lesson is always being prepared ahead; the same request is never sent twice. A lesson is written, tidied by rule, proofread
// by the second pass and tidied again – only then is it offered. les.chk records the check (n = how many corrections it made).
// … and for the help with writing the learner has now (a lesson from before that was noted counts as written for free writing)
const hsOf=L=>L.hs===undefined?2:L.hs;
const lessonFits=p=>{const n=p.next,L=n&&n.les;return !!(L&&(n.pos||(!(hasCourse(p)&&!L.pre&&(!CRS[courseId(p)]||courseLes(p)))&&L.chk&&(L.tu||"lena")===tutorId()&&hsOf(L)===helpStage(p))))};
/* ---- how a lesson is made ----
   One lesson in one piece took minutes: written, proofread as a whole, and only then offered. Now the core is written and proofread first and
   the lesson is offered; exercises, writing and role-play are written and proofread at the same time while the learner listens to the
   dialogue and learns the words. L.open names the parts that are still missing. Nothing is shown before its second check. */
const cutPart=(L,part)=>{const r=toRaw(L),o={exercises:[]};for(const k of LPART[part])o[k]=r[k];return o};
const cutJ=(j,part)=>{const o={};for(const k of LPART[part])o[k]=j[k];return o};
const tidyPart=(p,j,part)=>{const F=x=>x&&fixLesson(cutJ(x,part),part);let L=F(j);if(L)L=F(toRaw(lintLesson(p,L)));return L?cutPart(L,part):null};
// writes one part and has it checked. Three attempts, each a little different: another try with the same settings often fails the same way.
// ref: the core for the writer, refOk: a promise of the checked core for the proofreader
async function makePart(p,part,o){o=o||{};let last,d=o.kept||null;
 for(let i=0;i<3;i++){try{
   if(!d){if(o.phase)o.phase("write");const j=await ask(lessonPrompt(p,part,o.ref),{maxTokens:part==="core"?4500:4000,schema:i<2?SC[part]:undefined,effort:i?"medium":"low",modelTier:i<2?undefined:"spare"});d=tidyPart(p,j,part);if(!d){last=bad(part+": "+LPART[part].map(k=>k+" "+(Array.isArray(j&&j[k])?j[k].length:j&&j[k]?"ok":"–")).join(", "));continue}}
   if(o.draft)o.draft(d);if(o.phase)o.phase("check");const ref=o.refOk?await o.refOk():null,raw=JSON.parse(JSON.stringify(d)),n=await secondCheck(p,raw,"lesson",ref),ok=tidyPart(p,raw,part);
   if(!ok){d=null;last=bad(part+": check");continue}                                    // the check took too much away: the part is written anew
   return{raw:ok,n}}
  catch(e){last=e;if(e&&["no_key","bad_key","credit"].includes(e.code))break;if(e&&e.code==="rate_limited"&&!window.__TU_FAST)await sleep(Math.min(20,e.wait||4)*1000)}}
 throw last||bad()}
// the parts that are being written now, by lesson; a part arrives in the lesson itself, wherever it is shown or kept
const PARTS=new WeakMap();
function partIn(p,L,part,pr){let m=PARTS.get(L);if(!m)PARTS.set(L,m={});
 const q=m[part]=pr.then(r=>{const F=fixLesson(cutJ(r.raw,part),part),same=[L,p.next&&p.next.les,p.after&&p.after.les].filter((x,i,a)=>x&&x.open&&x.open[part]&&(x===L||x.id===L.id)&&a.indexOf(x)===i);
   for(const x of same){for(const k of LPART[part])x[k]=F[k];x.chk.n+=r.n;delete x.open[part];if(!Object.keys(x.open).length)delete x.open}
   keep();try{warmLesson(L,p,TU.les&&TU.les.L===L?{step:TU.les.steps[TU.les.i]}:{base:TU.les?.5:1})}catch(e){}return L});
 q.catch(()=>{if(m[part]===q)delete m[part]});return q}
// what is still missing of a lesson (after closing the app, or when a request failed) is asked for now; part: wait for this one only
function complete(p,L,part){if(!L||!L.open||(part&&!L.open[part]))return Promise.resolve(L);const m=PARTS.get(L)||{},ref=cutPart(L,"core");
 return Promise.all(Object.keys(L.open).filter(x=>!part||x===part).map(x=>m[x]||partIn(p,L,x,makePart(p,x,{ref,refOk:async()=>ref})))).then(()=>L)}
// p: the learner (for a lesson ahead: as he or she will be then), real: the profile it is for. Resolves as soon as the lesson can begin.
async function makeLesson(p,real,o){let side=null,of=null;const core=makePart(p,"core",{kept:o.kept,phase:o.phase,draft:d=>{if(of===d)return;of=d;if(o.draft)o.draft(fixLesson(cutJ(d,"core"),"core"));
   side={};for(const x of["ex","rest"]){side[x]=makePart(p,x,{ref:d,refOk:()=>core.then(r=>r.raw)});side[x].catch(()=>{})}}});
 const r=await core,L=fixLesson(cutJ(r.raw,"core"),"core");L.id=Math.random().toString(36).slice(2,9);L.open={ex:1,rest:1};L.chk={n:r.n,at:Date.now()};L.tu=o.tu;L.hs=o.hs;
 for(const x in side)partIn(real,L,x,side[x]).catch(()=>{});return L}
/* The next lesson is prepared while this one is still running (from the exercises on), for the case that the goal is reached – so it is ready,
   with its recordings, when it is wanted. It waits in p.after. */
const AHEAD={};
function nextStep(p){const li=LEVELS.indexOf(p.level),u=p.unit+1;return u<8?{level:p.level,unit:u}:li<LEVELS.length-1?{level:LEVELS[li+1],unit:0}:null}
function aheadLesson(p,L){try{const s=nextStep(p);if(!s||!hasKey())return;const q=Object.assign({},p,s,{next:null,after:null,dial:s.unit?p.dial:Math.min(p.dial,0),srs:[...(p.srs||[]),...L.vocab.map(x=>({t:x.t,n:x.n}))]}),lk=lessonKey(q),tu=tutorId(),hs=helpStage(q);
  if(hasCourse(q)&&(!CRS[courseId(q)]||CRS[courseId(q)].then||courseLes(q)))return;if(p.after&&p.after.lk===lk&&(p.after.les.tu||"lena")===tu){complete(q,p.after.les).catch(()=>{});return}if(AHEAD[p.id]&&AHEAD[p.id].lk===lk)return;
  const a=AHEAD[p.id]={lk,pr:makeLesson(q,p,{tu,hs}).then(N=>{p.after={lk,les:N,at:Date.now()};keep();sayPublish(p);return N})};a.pr.catch(()=>{}).then(()=>{if(AHEAD[p.id]===a)delete AHEAD[p.id]})}catch(e){}}
// takes the lesson that was prepared ahead, if it is the right one; one written with more help than is needed now still fits
function adopt(p){const a=p.after;if(!a||!a.les||a.lk!==lessonKey(p)||(a.les.tu||"lena")!==tutorId()||hsOf(a.les)>helpStage(p)||(p.next&&p.next.pos)){if(a&&a.lk===lessonKey(p))p.after=null;return null}
 a.les.hs=helpStage(p);p.next={key:a.lk+":"+p.dial,les:a.les,at:a.at};p.after=null;keep();return a.les}
/* ---- ready-made lessons ----
   The first lessons of a course are written, proofread and recorded in advance (tools/tutor/course, tutor/course/*.json). They open at once,
   without a request to Claude, and speak with the natural voice from the first sentence. Claude writes a lesson when a goal is repeated
   (new situation, the learner's own mistakes) and for every level that has no ready-made lessons yet. */
const COURSES=["de-br"],CRS={};
const courseId=p=>p.from+"-"+recLang(p.to,p);
const hasCourse=p=>!!p&&COURSES.includes(courseId(p));
function courseLoad(p){const id=courseId(p);if(!hasCourse(p))return Promise.resolve(null);if(CRS[id]&&!CRS[id].then)return Promise.resolve(CRS[id]);
 return CRS[id]||(CRS[id]=fetch("tutor/course/"+id+".json?v="+(typeof TUV==="string"?TUV:"")).then(r=>r.ok?r.json():null).then(j=>CRS[id]=j||{},()=>{CRS[id]={};setTimeout(()=>{delete CRS[id]},20000);return null}))}
function courseLes(p,again){const c=CRS[courseId(p)],a=c&&!c.then&&c[p.level],raw=a&&a[Math.min(7,p.unit)];if(!raw||(!again&&((p.units||{})[p.level+":"+p.unit]||{}).n))return null;
 // the tutor's name, and «obrigada / obrigado» for the woman and the man
 const m=tutor().g==="m",j=JSON.parse(JSON.stringify(raw).replace(/\{T\}/g,TN()));if(m&&p.to==="pt"){const f=x=>x&&x.replace(/Obrigada/g,"Obrigado").replace(/obrigada/g,"obrigado"),r=j.roleplay;r.opener=f(r.opener);r.turns.forEach(x=>{x.t=f(x.t)})}
 const L=fixLesson(j);if(!L)return null;L.chk={n:0,at:0};L.tu=tutorId();L.hs=helpStage(p);L.pre=1;return L}
function prepare(p){
 if(!(p.next&&p.next.pos)&&hasCourse(p)){const id=courseId(p);if(!CRS[id]||CRS[id].then)return courseLoad(p).then(()=>prepare(p));
  const key=lessonKey(p)+":"+p.dial,L=courseLes(p);if(L){if(!(p.next&&p.next.les&&p.next.les.pre&&p.next.key===key&&lessonFits(p))){p.next={key,les:L,at:Date.now()};keep()}try{warmLesson(p.next.les,p)}catch(e){}return Promise.resolve(p.next.les)}}const tu=tutorId(),hs=helpStage(p),key=lessonKey(p)+":"+p.dial,gk=key+"|"+tu+"|"+hs;let have=p.next&&p.next.key===key&&p.next.les;if(have&&lessonFits(p)){complete(p,have).catch(()=>{});return Promise.resolve(have)}if(have&&((have.tu||"lena")!==tu||hsOf(have)!==hs))have=null;if(TU.gen[p.id]&&TU.gen[p.id].key===gk)return TU.gen[p.id].pr;
 const g={key:gk,phase:"write",note:null},phase=x=>{g.phase=x;try{if(g.note)g.note(x)}catch(e){}},kept=TU.draft&&TU.draft.id===p.id&&TU.draft.key===gk?TU.draft.les:null;
 const done=L=>{TU.draft=null;p.next={key,les:L,at:Date.now()};keep();try{warmLesson(L,p,{base:TU.les?.5:1})}catch(e){}return L};
 g.pr=(async()=>{
  if(!have){let L=adopt(p);if(!L&&AHEAD[p.id]&&AHEAD[p.id].lk===lessonKey(p)){await AHEAD[p.id].pr.catch(()=>{});L=adopt(p)}if(L){try{warmLesson(L,p)}catch(e){}complete(p,L).catch(()=>{});return L}}
  // a lesson from before there was a second check: it is only checked
  else{phase("check");const raw=toRaw(have),n=await secondCheck(p,raw,"lesson");let L=fixLesson(raw);if(L)L=fixLesson(toRaw(lintLesson(p,L)));if(L){L.chk={n,at:Date.now()};L.tu=tu;L.hs=hs;return done(L)}}
  // the second pass changes little: the recordings begin with the sentences now, while they are being checked
  return done(await makeLesson(p,p,{tu,hs,phase,kept:kept&&cutPart(kept,"core"),draft:d=>{TU.draft={id:p.id,key:gk,les:d};try{warmLesson(d,p,{base:TU.les?.5:1})}catch(e){}}}))})();
 TU.gen[p.id]=g;g.pr.then(()=>{},()=>{}).then(()=>{if(TU.gen[p.id]===g)delete TU.gen[p.id]});return g.pr}
// Claude could not write the lesson: the ready-made one of this unit (Brazilian Portuguese) can be done once more
function takeCourse(p,test){const L=hasCourse(p)?courseLes(p,true):null;if(L&&!test){p.next={key:lessonKey(p)+":"+p.dial,les:L,at:Date.now()};keep()}return !!L}
// exercises outside a lesson (grammar practice, placement test) get the same second check
async function checkedEx(p,list,kind){const tidyEx=l=>fixEx(lintLesson(p,{exercises:fixEx(l)}).exercises.map(rawEx));let ex=tidyEx(list);if(!ex.length)return ex;const raw={exercises:ex.map(rawEx)};
 for(let i=0;;i++){try{await secondCheck(p,raw,kind);break}catch(e){if(i||(e&&(e.code==="no_key"||e.code==="bad_key")))throw e}}
 return tidyEx(raw.exercises)}
/* ---- placement: twelve graded questions, three per level; the first level that is not yet secure is where the course starts ---- */
function placePrompt(p){const ui=LNEN[p.from],tg=LNEN[p.to],vn=VARN[p.to][va(p)];
 return `Write a short placement test for a learner of ${vn} whose native language is ${ui}${p.kid?" (a child of about 12: child-friendly content)":""}. 12 multiple-choice items: exactly 3 for each CEFR level A1, A2, B1, B2, in this order. Each item is one ${tg} sentence with a gap ___ and 4 options in ${tg}; exactly one option is correct and every other option is clearly wrong in this sentence. Within a level, test two typical grammar structures and one typical word or expression of that level; distractors are typical learner errors. A learner at a lower level must not be able to guess the answer from the sentence. All ${tg} is correct, natural ${vn}.
Return JSON only: {"items":[{"lv":"A1","q":"<${tg} sentence with ___>","opts":["","","",""],"answer":"<the one correct option, copied exactly from opts>"}]}`}
const placeItems=j=>fixEx(A_(j&&j.items).map(x=>Object.assign({},x,{type:"mc"}))).filter(x=>LEVELS.includes(x.lv)&&x.q.includes("___"));
function placeBy(items){const by={};A_(items).filter(x=>LEVELS.includes(x.lv)).forEach(x=>(by[x.lv]=by[x.lv]||[]).push(x));return LEVELS.every(l=>(by[l]||[]).length>=2)?by:null}
/* ---- writing: a short text, corrected and explained ---- */
function writePrompt(p,task,text){const ui=LNEN[p.from],tg=LNEN[p.to],vn=VARN[p.to][va(p)];
 return `You are ${TN()}, a kind and exact ${tg} teacher. Correct this short text by ${who(p)}.
TASK (given in ${ui}): ${task}
THE LEARNER WROTE: """${text}"""
Correct into natural ${vn}, changing as little as possible and keeping the learner's ideas and level. List every real error (spelling including accents and capital letters, grammar, word order, word choice); do not list matters of taste, and never mark something as wrong that is correct ${vn}. Explanations in ${ui} – correct ${NAT[p.from]}, addressing the learner as «${DU[p.from]}» – short and concrete, naming the rule. Put ${tg} words inside ${ui} texts in quotation marks ${QM[p.from]}. Praise something specific the learner did well (effort, a good structure, a good word), never talent.
Return JSON only: {"corrected":"<the whole corrected text>","fixes":[{"orig":"<the exact wrong word(s), copied letter for letter from the learner's text>","better":"<the correct form>","type":"sp|gr|wo|vo","why":"<${ui}, at most 16 words>"}],"strong":"<${ui}: one specific thing done well>","tip":"<${ui}: the one thing to practise next>","score":{"content":0-3,"grammar":0-3,"vocab":0-3,"spelling":0-3},"cefr":"<A1|A2|B1|B2: the writing level shown>","ontask":true|false}
"type": sp = spelling, gr = grammar, wo = word order, vo = word choice. At most 8 fixes, the most useful first. If the text is not in ${tg} or not about the task, set "ontask" to false and explain kindly in "tip".
Before you answer, read "corrected" once more as a native speaker of ${vn}: it must not contain a single error, and every "better" must appear in it.`}
/* ---- grammar practice on one rule the learner has met ---- */
function drillPrompt(p,g){const ui=LNEN[p.from],tg=LNEN[p.to],weak=(p.errs||[]).slice(-5).map(x=>x.better).join(" | ");
 return `You are an expert ${tg} teacher. Write 8 fresh grammar exercises for ${who(p)}.
GRAMMAR POINT: ${g.title} – ${g.explain}${g.rule?" ("+g.rule+")":""}
${state(p)}${weak?`\nEarlier mistakes of this learner (recycle where they fit): ${weak}.`:""}
The level is ${p.level}: ${LVRULE[p.level]}. New sentences from everyday life${p.kid?" of a 12-year-old":""}; ordered from easy to hard; reasons and hints in ${ui}.
${QUAL(p)}
Use these types, each at least once:
${EXTYPES(ui,tg)}
Return JSON only: {"exercises":[ ... 8 items ... ]}`}

/* ---- conversation ---- */
function turnPrompt(p,k){const ui=LNEN[p.from],tg=LNEN[p.to],vn=VARN[p.to][va(p)],lv=p.level;
 const hist=k.hist.map(h=>(h.who==="t"?TN()+": ":p.name+": ")+h.text).join("\n")||"(nothing yet – you start)";
 return `You are ${TN()} (${TW()}), a warm, patient ${tg} tutor in a spoken conversation with ${who(p)}. Where ${tg} marks whether the speaker is a man or a woman, you speak as ${TW()}.
${k.mode==="role"?`ROLE-PLAY: ${k.scene}\nWhat the learner should manage: ${k.goals.join("; ")}.${k.phrases.length?"\nPhrases from today's lesson: "+k.phrases.map(x=>x.t).join(" | "):""}`:`FREE CONVERSATION about: ${k.topic}. Be curious about the learner's own life and opinions.`}
HOW YOU SPEAK: only ${vn} – flawless, as a native speaker says it, never forms of another variety; at ${lv}: ${LVRULE[lv]}. One or two short sentences, then exactly one question or prompt that keeps the learner talking. React to the content of what the learner said first (you are a person, not a marking machine). ${k.mode==="role"?"Stay in your role.":""}
${copeNote(k)}
CORRECTING: the learner's messages come from speech recognition, so ignore punctuation, capital letters and obvious recognition slips. If the last message contains an error that matters at ${lv}, give at most ONE correction in "fix" (the most useful one) and use the correct form naturally in your reply. If it was fine or only slightly unusual, "fix" is null – never correct something that is correct. If the learner is stuck, silent, or answers in ${ui}, ask an easier question.
After ${k.max} learner turns, or when the goals are reached, close the conversation warmly in ${tg} (no further question) and set "done" to true.
CONVERSATION SO FAR:
${hist}
Return JSON only: {"reply":"<${tg}>","tr":"<the exact translation of reply into ${NAT[p.from]}>","fix":null or {"better":"<the learner's last sentence in correct ${tg}>","why":"<${ui}, at most 14 words>"},"hint":"<what the learner could answer next: one correct ${tg} sentence of 3–8 words at ${lv}>","cope":"<how the learner coped in the last message: hard|ok|easy>","done":false}`}
// a scripted role-play: only the learner's last answer is looked at
function fixPrompt(p,k,q,text){const ui=LNEN[p.from],tg=LNEN[p.to],vn=VARN[p.to][va(p)];
 return `You check one spoken answer in a ${tg} role-play. Learner: ${who(p)}. Situation: ${k.scene}
The tutor said: ${q}
The learner answered (written down by speech recognition, so ignore punctuation, capital letters, accents and words that are obviously misheard): ${text}
If the answer contains an error in grammar or word choice that matters at ${p.level}, give the one most useful correction; otherwise "fix" is null. A short answer of one or two words is fine. Never correct something that is correct ${vn}.
Return JSON only: {"fix":null or {"better":"<the learner's answer in correct ${vn}>","why":"<${ui} – ${NAT[p.from]}, at most 12 words; ${tg} words in quotation marks ${QM[p.from]}>"},"cope":"<hard|ok|easy>"}`}
function feedbackPrompt(p,k){const ui=LNEN[p.from],tg=LNEN[p.to];
 return `You are ${TN()} (${TW()}), a ${tg} tutor. Give ${who(p)} feedback on this conversation. Be specific and kind; praise effort, strategies and concrete things said, never talent. Everything in ${ui} is correct ${NAT[p.from]} and addresses the learner as «${DU[p.from]}»; every ${tg} form you give is correct ${VARN[p.to][va(p)]} and stands in quotation marks ${QM[p.from]} inside a ${ui} text.
CONVERSATION:\n${k.hist.map(h=>(h.who==="t"?TN()+": ":p.name+": ")+h.text).join("\n")}
Return JSON only: {"msg":"<one warm sentence in ${ui}>","strong":["<${ui}: a concrete thing that went well>","<${ui}>"],"focus":[{"said":"<what the learner said>","better":"<correct ${tg}>","why":"<${ui}, short>"}],"phrases":[{"t":"<useful ${tg} phrase for next time>","n":"<${ui}>"}],"cefr":"<A1|A2|B1|B2: the speaking level shown>"}
At most 2 items in "focus" (only real errors; empty list if none) and at most 3 in "phrases".`}
function judgePrompt(p,x,ans){const ui=LNEN[p.from],tg=LNEN[p.to];
 return `A learner of ${VARN[p.to][va(p)]} (level ${p.level}, native ${ui}) was asked to say in ${tg}: "${x.n}". Model answers: ${x.a.map(a=>'"'+a+'"').join(" / ")}. The learner answered: "${ans}" (ignore punctuation and a missing capital letter at the start).
Is the learner's answer correct ${tg} with the same meaning? Other correct wordings count as correct; spelling mistakes do not. Return JSON only: {"ok":true|false,"better":"<the best correct version closest to the learner's attempt>","why":"<${NAT[p.from]}, one short sentence: what to change, or empty if ok>"}`}
// before an answer that is not on the list is called wrong, it is looked at once more: another correct solution counts
function judgeExPrompt(p,x,ans){const ui=LNEN[p.from],vn=VARN[p.to][va(p)],gap=x.type==="gap",sols=gap?x.a.map(a=>x.q.replace("___",a)):x.type==="order"?[x.a,...(x.alt||[])]:x.a;
 const task=gap?`fill the gap in "${x.q}"`:x.type==="fix"?`correct the one error in "${x.q}"`:`build a sentence from exactly these words: ${x.w.join(" / ")}`;
 return `A learner of ${vn} (level ${p.level}, native ${ui}) had to ${task}. Expected: ${sols.map(a=>'"'+a+'"').join(" / ")}. The learner's sentence: "${gap?x.q.replace("___",ans):ans}" (ignore punctuation and a missing capital letter at the start).
Is the learner's sentence completely correct ${vn} – spelling with every accent, grammar, word order – and does it solve the task with a meaning that fits? A different but fully correct solution counts as correct; a spelling mistake does not. Return JSON only: {"ok":true|false,"why":"<${NAT[p.from]}, one short sentence: what is wrong, or empty if ok>"}`}

/* ================= spaced repetition of the words (Leitner boxes: 1, 2, 4, 8, 16, 35 days) ================= */
const BOX=[0,1,2,4,8,16,35];
function srsAdd(p,items){const have=new Set((p.srs||[]).map(x=>norm(x.t)));for(const v of items){if(!v.t||!v.n||have.has(norm(v.t)))continue;p.srs.push({t:v.t,n:v.n,ex:v.ex||"",box:1,due:Date.now()+DAY*.8});have.add(norm(v.t))}if(p.srs.length>400)p.srs=p.srs.slice(-400)}
const srsDue=p=>(p.srs||[]).filter(x=>x.due<=Date.now()).sort((a,b)=>a.due-b.due);
function srsMark(x,ok){x.box=ok?Math.min(BOX.length-1,(x.box||1)+1):1;x.due=Date.now()+(ok?BOX[x.box]*DAY:6e5)}
function errAdd(p,list){for(const e of list){if(!e||!e.better)continue;p.errs.push({better:String(e.better).slice(0,160),why:String(e.why||"").slice(0,120)})}if(p.errs.length>24)p.errs=p.errs.slice(-24)}
// points for the savings goal: only for a child's profile, with a daily ceiling
function reward(p,pts){if(!p.kid||!(pts>0))return 0;const k=dayKey();if(p.day.k!==k)p.day={k,pts:0};const n=Math.max(0,Math.min(pts,120-p.day.pts));if(!n)return 0;p.day.pts+=n;try{S.coins+=n;save();if(typeof renderHud==="function")renderHud()}catch(e){}return n}

window.__TU_CORE={appL,helpStage,helpAfter,TUTORS,tutor,tutorId,setTutor,tx,lessonFits,tn,tnL,lbl,quo,sayOf,natT,tgT,checkedEx,placeItems,placeBy,judgeExPrompt,lintLesson,fixLesson,toRaw,reviewPrompt,applyChanges,lessonPrompt,TU,store,keep,P,t,lvI,va,unitTitle,lessonKey,touchStreak,mk,esc,uid,pick,shuf,sleep,dayKey,DAY,BASE,norm,words,same,matchAny,align,fold,
 langSegs,recParts,devParts,recList,recHas,whyFail,recIndex,fixedSay,sayJobs,sayPublish,recPoll,REC:REC_,pubText,fixPrompt,COURSES,hasCourse,courseLoad,courseLes,scripted,recComing,recReady:(p,L)=>{const j=sayJobs(p,L);return j.length?j.filter(x=>REC_.ix.has(x.k)).length/j.length:1},faceLoad,faceState,getFace:()=>FACE,viewOn,say,sayLine,line,stopSay,setSub,warm,warmLines,warmLesson,lessonSay,bank:{BANK,WANT,kept,key:bkey,get:bankGet},flow,prep,speed,liveOK,codeOf,listen,stopListen,micOK,micDenied:()=>srBlocked,hasKey,ask,prepare,takeCourse,complete,aheadLesson,
 placePrompt,writePrompt,drillPrompt,fixEx,turnPrompt,feedbackPrompt,judgePrompt,WLEN,SK,skillAdd,skillV,afterLesson,setLevel,srsAdd,srsDue,srsMark,errAdd,reward,$};
})();
(function(){
"use strict";
if(window.TUTOR)return;
const C=window.__TU_CORE,D=window.__TU_DATA;
const {appL,TUTORS,tutor,tutorId,setTutor,tx,lessonFits,TU,store,keep,P,t,tn,tnL,lbl,va,unitTitle,mk,esc,pick,shuf,sleep,BASE,norm,words,same,matchAny,align,fold,faceLoad,getFace,say,sayLine,stopSay,setSub,warm,codeOf,listen,stopListen,micOK,micDenied,hasKey,ask,prepare,placePrompt,placeItems,placeBy,checkedEx,judgePrompt,judgeExPrompt,natT,tgT,SK,skillV,setLevel,srsDue,srsMark,$}=C;
const {LANGS,LN,VARIANTS,LEVELS,UI,UNITS,KEYS,SAY}=D;
const body=()=>$("tuBody");
const h=html=>{const b=body();b.innerHTML=html;try{const m=document.querySelector("main");if(m)m.scrollTop=0;window.scrollTo(0,0);b.scrollTop=0;side();fit()}catch(e){}};
/* ---- one screen ----
   On a phone every exercise fills the whole screen (class «one»): a small portrait on top, next to it the name of the step and what the tutor
   says, below it the task, and the button that is needed always in view – also above the keyboard. If something does not fit, the spacing and
   the portrait shrink step by step (d1–d3) before anything has to be scrolled; where there is plenty of room and it is about speaking or
   listening, the picture is large («big»). Tablets, computers and phones held sideways keep the tutor beside the work. */
const LISTS=["who","setup","home"],narrow=matchMedia("(max-width:699px) and (orientation:portrait),(max-width:559px)");
const isOne=()=>{const r=$("tuRoot");return !!r&&r.classList.contains("one")};
// the name of the step stands next to the portrait
function side(){const s=$("tuSide");if(!s)return;const c=body().querySelector(".tu-count");s.innerHTML=c?c.innerHTML:`<b>${esc(tutor().name)}</b>`}
let fitting=false;const IOS=/iP(hone|od|ad)/.test(navigator.userAgent);
function fit(){const r=$("tuRoot"),b=body();if(!r||!b||fitting)return;fitting=true;try{
  const c=r.classList,scr=r.dataset.screen,vv=window.visualViewport,one=narrow.matches&&!!scr&&!LISTS.includes(scr);
  c.toggle("one",one);c.remove("d1","d2","d3","roomy");b.style.paddingBottom="";if(!one){c.remove("kb","chat","told");r.style.removeProperty("--vt");r.style.removeProperty("--vh");return}
  const ht=vv?vv.height:innerHeight,kb=c.contains("typing")&&ht<(document.documentElement.clientHeight||innerHeight)*.8,talk=!!b.querySelector(".tu-dock");
  r.style.setProperty("--vt",(vv?vv.offsetTop:0)+"px");r.style.setProperty("--vh",ht+"px");c.toggle("kb",kb);c.toggle("chat",talk);c.toggle("told",!!$("tuNext"));
  // the row with the button that leads on stays at the lower edge
  b.querySelectorAll(".tu-act").forEach(e=>e.classList.remove("tu-act"));const go=$("tuNext")?null:[...b.querySelectorAll("#tuCheck,#tuGo,#tuGo2")].pop();if(go)(go.closest(".row,.tu-microw")||go).classList.add("tu-act");
  const over=()=>b.scrollHeight-b.clientHeight>1;
  if(talk){if(!kb&&ht>=700)c.add("roomy");else if(ht<620)c.add("d1");if(kb&&IOS)b.style.paddingBottom="22px";b.scrollTop=b.scrollHeight;return}
  // iOS lays a bar with arrows and a tick over the page above the keyboard: keep that strip free as long as there is room for it
  if(kb&&IOS)b.style.paddingBottom="60px";
  for(const d of["d1","d2"]){if(!over())break;c.add(d)}
  if(over())b.style.paddingBottom="";if(over())c.add("d3");
  if(!kb&&!c.contains("d1")&&($("tuMic")||scr==="lesson"&&TU.les&&["intro","end"].includes(TU.les.steps[TU.les.i]))){c.add("roomy");if(over())c.remove("roomy")}
 }catch(e){}finally{fitting=false}}
// what is scrolled: the work area, or the page
const scroller=()=>isOne()?body():document.querySelector("main");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const own=l=>cap(LN[l][l]);                       // a language in its own words
const fill=(s,o)=>String(s).replace(/\{(\w+)\}/g,(m,k)=>o[k]!==undefined?o[k]:m);
const IC={back:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
 play:'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
 mic:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
 stop:'<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
 pause:'<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4.5" height="14" rx="1.3"/><rect x="13.5" y="5" width="4.5" height="14" rx="1.3"/></svg>',
 snd:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9v6h4l5 4V5L7 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>',
 mute:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9v6h4l5 4V5L7 9z"/><path d="M16 9l5 6M21 9l-5 6"/></svg>',
 pen:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
 talk:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/></svg>',
 write:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16zM13 7l4 4"/></svg>',
 gram:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM9 9h6M9 13h4"/></svg>',
 cards:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="6" width="12" height="14" rx="2"/><path d="M8 3h10a2 2 0 0 1 2 2v12"/></svg>',
 // slow speech: a tortoise (on = she speaks more slowly)
 slowI:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3.500 15.500a6.800 6.300 0 0 1 13.600 0z"/><path d="M17.100 14.200c.6-1.900 3.900-2.200 4.300-.2.200 1.300-1.100 1.900-2.500 1.500"/><path d="M6.500 15.500v2.800M13.800 15.500v2.800M3.500 15.500l-1.300.9"/></svg>',
 send:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg>'};

/* ================= frame: Lena on top, the work below ================= */
function shell(){if($("tuStage"))return;$("tuView").innerHTML=`<div class="tu" id="tuRoot"><div class="tu-top"><button class="tu-ic" id="tuBack">${IC.back}</button><div class="tu-ttl" id="tuTtl"></div><button class="tu-ic" id="tuPause" hidden>${IC.pause}</button><button class="tu-ic tu-spd" id="tuSpd" hidden></button><button class="tu-ic" id="tuSnd" hidden></button></div>
 <div class="tu-stage" id="tuStage" data-state="idle"><img class="tu-still" src="${BASE}${tutor().still}?v=${tutor().v}" alt=""><canvas id="tuCanvas"></canvas><div class="tu-dot" aria-hidden="true"><i></i><i></i><i></i></div><div class="tu-vload" id="tuVload" hidden></div><div class="tu-count tu-side" id="tuSide" aria-hidden="true"></div><div class="tu-sub" id="tuSub" hidden></div></div>
 <div class="tu-prog" id="tuProg" hidden></div><div class="tu-body" id="tuBody"></div></div>`;
 $("tuBack").onclick=back;$("tuPause").onclick=()=>window.__TU_MODES.pause();
 $("tuSnd").onclick=()=>{const p=P();if(!p)return;p.mute=!p.mute;if(p.mute)stopSay();keep();bar()};
 $("tuSpd").onclick=()=>{const p=P();if(!p)return;p.slow=p.slow===false;keep();bar();
  // another speed is another recording: make the rest of the lesson ahead at the new speed
  try{const LS=TU.les;if(LS&&LS.L)C.warmLesson(LS.L,p,{step:LS.steps[LS.i]});else{C.warmLines();if(p.next&&p.next.les)C.warmLesson(p.next.les,p)}}catch(e){}};
 // while the learner types, Lena makes room for the keyboard
 const r=$("tuRoot");r.addEventListener("focusin",e=>{if(e.target.matches("input[type=text],input:not([type]),textarea")){r.classList.add("typing");fit()}});r.addEventListener("focusout",()=>setTimeout(()=>{if(!r.contains(document.activeElement)||!document.activeElement.matches("input,textarea")){r.classList.remove("typing");fit()}},120));
 // new content, a hint that appears, feedback, the keyboard, a turned phone: fit again
 new MutationObserver(()=>fit()).observe(body(),{childList:true,subtree:true,attributes:true,attributeFilter:["hidden"]});
 for(const w of [window,window.visualViewport])if(w)w.addEventListener("resize",()=>fit());if(window.visualViewport)visualViewport.addEventListener("scroll",()=>{if(isOne())fit()});
 faceLoad();try{C.recIndex()}catch(e){}}
function bar(title){const p=P(),lab=(el,x)=>{el.title=x;el.setAttribute("aria-label",x)};if(title!==undefined)TU.title=title;$("tuTtl").textContent=TU.title||"";const s=$("tuSnd"),v=$("tuSpd"),pz=$("tuPause");lab($("tuBack"),t("back"));s.hidden=v.hidden=!p;pz.hidden=!(p&&TU.les&&TU.screen==="lesson");if(!p)return;lab(pz,t("pauseB"));
 s.innerHTML=p.mute?IC.mute:IC.snd;s.classList.toggle("off",!!p.mute);lab(s,p.mute?t("unmute"):t("mute"));v.innerHTML=IC.slowI;v.classList.toggle("on",p.slow!==false);v.classList.toggle("off",p.slow===false);v.setAttribute("aria-pressed",p.slow!==false);lab(v,lbl("speed")+" "+(p.slow===false?t("normal"):t("slow")))}
function prog(steps,i){const el=$("tuProg");if(!steps){el.hidden=true;return}el.hidden=false;el.innerHTML=steps.map((s,k)=>`<i class="${k<i?"done":k===i?"on":""}"></i>`).join("")}
function go(screen,arg){stopSay();stopListen();TU.screen=screen;$("tuRoot").dataset.screen=screen;$("tuBody").innerHTML="";if(screen!=="lesson")prog(null);setSub("");({who:vWho,setup:vSetup,place:vPlace,home:vHome})[screen](arg)}
function back(){const s=TU.screen;if(s==="who"){stopSay();try{showView("spielen")}catch(e){}return}
 if(s==="setup"){if(TU.edit&&TU.edit._from==="home")return go("home");if(store().profiles.some(p=>p.setup))return go("who");stopSay();try{showView("spielen")}catch(e){}return}if(s==="home")return go("who");
 if(s==="lesson"&&TU.les)return window.__TU_MODES.stopLesson();
 TU.talk=null;go(P()&&P().setup?"home":"who")}

/* ================= who is learning ================= */
const hue=s=>{let x=0;for(const c of String(s))x=(x*31+c.charCodeAt(0))%360;return x};
// the person who is signed in to the app (family profile): the courses here are this person's languages
const me=()=>{let c=null;try{c=typeof FAM!=="undefined"&&FAM.cur?FAM.cur():null}catch(e){}return{name:(c&&c.name)||(S.name&&S.name!=="Spieler"?S.name:""),kid:!(c&&c.role==="eltern"),known:!!(c&&c.name)}};
function newCourse(from){const m=me(),st=store(),old=st.profiles.find(p=>p.setup);TU.edit=Object.assign(mk(m.name,m.kid),{_new:true,_from:from||"",from:old?old.from:appL()});if(old&&TU.edit.to===TU.edit.from)TU.edit.to=LANGS.find(l=>l!==TU.edit.from);go("setup")}
// Lena or Leo: the choice belongs to the person and holds for all of that person's courses
const tutorPick=lang=>`<div class="tu-tpick" role="radiogroup" aria-label="${esc(UI[lang].tutorPick)}">${Object.values(TUTORS).map(x=>`<button class="tu-tp${x.id===tutorId()?" on":""}" role="radio" aria-checked="${x.id===tutorId()}" data-tu="${x.id}"><img src="${BASE}${x.still}?v=${x.v}" alt=""><b>${x.name}</b></button>`).join("")}</div>`;
function tutorWire(redraw){body().querySelectorAll("[data-tu]").forEach(b=>b.onclick=()=>{if(setTutor(b.dataset.tu)){TU.intro=1;redraw()}})}
function vWho(){TU.P=null;TU.edit=null;const st=store(),m=me(),ready=st.profiles.filter(p=>p.setup),lang=(ready[0]||{}).from||appL(),L=UI[lang];bar(L.tutor);
 // nothing chosen yet: straight to choosing the first language
 if(!ready.length){const b=st.profiles[0];if(b){TU.edit=Object.assign({},b,{_id:b.id,_new:true,name:b.name||m.name,kid:m.known?m.kid:b.kid});return go("setup")}return newCourse()}
 h(`<div><h1 class="tu-h1">${esc(L.who)}</h1><p class="muted">${esc(L.whoSub)}</p></div>
 <div class="tu-who">${ready.map(p=>`<button class="card tu-p" data-id="${p.id}"><span class="tu-av" style="background:hsl(${hue(p.to+p.from)} 55% 46%)">${esc(p.to.toUpperCase())}</span><span class="tu-pn"><b>${esc(cap(LN[p.from][p.to]))}</b><small>${m.name&&p.name&&p.name.toLowerCase()!==m.name.toLowerCase()?esc(p.name)+" · ":""}${esc(UI[p.from].level)} ${p.level} · ${esc(tnL(p.from,"nLessons",p.lessons||0))}${p.streak>1?` · ${esc(tnL(p.from,"nDays",p.streak))}`:""}${p.next&&p.next.pos?` · ${esc(UI[p.from].contLesson)}`:""}</small></span></button>`).join("")}
 <button class="card tu-p tu-add" id="tuAdd"><span class="tu-av">+</span><span class="tu-pn"><b>${esc(L.addP)}</b></span></button></div>
 <div class="tu-tsec"><p class="eyebrow">${esc(L.tutorPick)}</p>${tutorPick(lang)}</div>`);
 body().querySelectorAll(".tu-p[data-id]").forEach(b=>b.onclick=()=>pickP(st.profiles.find(x=>x.id===b.dataset.id)));
 $("tuAdd").onclick=()=>newCourse();tutorWire(vWho);
 // the newly chosen tutor introduces herself or himself; otherwise a greeting once
 if(TU.intro){TU.intro=0;TU.hello=1;setTimeout(()=>{if(TU.screen==="who"&&!P())say(tx(L.welcome1),lang)},300)}
 else if(!TU.hello){TU.hello=1;setTimeout(()=>{if(TU.screen==="who"&&!P())say((m.name?tx(SAY[lang].greet).replace("{n}",m.name)+" ":"")+L.who,lang)},600)}}
function pickP(p){TU.P=p;store().cur=p.id;TU.support=false;keep();go("home");setTimeout(()=>{if(P()===p)try{if(HEAR.can(p.to))HEAR.load(p.to)}catch(e){}},1500);try{C.recIndex(true).then(()=>{C.warmLines();C.sayPublish(p)});}catch(e){}}

/* ================= profile ================= */
function vSetup(){const e=TU.edit,L=UI[e.from],locked=!e._new&&e.lessons>0;bar(e._new?L.setupT:L.edit);
 const chips=(k,opts,cur,dis)=>`<div class="tu-chips" data-k="${k}">${opts.map(([v,l])=>`<button class="tu-chip${String(v)===String(cur)?" on":""}" data-v="${esc(v)}"${dis?" disabled":""}>${esc(l)}</button>`).join("")}</div>`;
 const lvSel=e._lv!==undefined?e._lv:(e.lv0&&e.level==="A1"?0:LEVELS.indexOf(e.level)+1),vs=VARIANTS[e.to];
 const who=me();if(!e.name&&who.name)e.name=who.name;
 h(`<div class="card tu-form"><label class="f"${who.known?" hidden":""}>${esc(L.name)} <input id="tuName" value="${esc(e.name)}" maxlength="24" autocomplete="off"></label>
 <div><p class="eyebrow">${esc(L.tutorPick)}</p>${tutorPick(e.from)}</div>
 <div><p class="eyebrow">${esc(L.iSpeak)}</p>${chips("from",LANGS.map(l=>[l,own(l)]),e.from,locked)}</div>
 <div><p class="eyebrow">${esc(L.iLearn)}</p>${chips("to",LANGS.filter(l=>l!==e.from).map(l=>[l,cap(LN[e.from][l])]),e.to,locked)}${locked?`<p class="muted tu-s">${esc(L.otherLang)}</p>`:""}</div>
 <div><p class="eyebrow">${esc(L.variant)}</p>${chips("va",vs,e.va||vs[0][0])}</div>
 <div><p class="eyebrow">${esc(L.myLevel)}</p><div class="tu-lv" data-k="_lv">${L.lv.map((x,i)=>`<button class="opt${i===lvSel?" on":""}" data-v="${i}"><b>${esc(L.lvTag[i])}</b> ${esc(x)}</button>`).join("")}</div></div>
 <label class="tu-check"><input type="checkbox" id="tuKid"${e.kid?" checked":""}><span><b>${esc(L.kid)}</b><small>${esc(L.kidSub)}</small></span></label>
 <div><p class="eyebrow">${esc(L.why)}</p>${chips("why",L.whyOpts.map(x=>[x,x]),e.why)}</div>
 <label class="f">${esc(L.interests)} <input id="tuInt" value="${esc(e.interests)}" maxlength="80" placeholder="${esc(L.interestsPh)}" autocomplete="off"></label>
 <div><p class="eyebrow">${esc(L.perDay)}</p>${chips("mins",[5,10,15,20].map(n=>[n,n+" "+L.min]),e.mins)}</div>
 <div class="row"><button class="btn primary" id="tuSave">${esc(L.save)}</button><button class="btn ghost" id="tuCancel">${esc(L.cancel)}</button></div>
 ${e._new?"":`<button class="btn small ghost tu-del" id="tuDel">${esc(L.del)}</button>`}</div>`);
 const grab=()=>{e.name=$("tuName").value.trim();e.interests=$("tuInt").value.trim();e.kid=$("tuKid").checked};
 body().querySelectorAll("[data-k] button").forEach(b=>b.onclick=()=>{grab();const k=b.parentNode.dataset.k;let v=b.dataset.v;if(k==="mins"||k==="_lv")v=+v;if(k==="why"&&e.why===v)v="";e[k]=v;
  if(k==="from"&&e.to===e.from)e.to=LANGS.find(l=>l!==e.from&&l!=="de")||"de";if(k==="from"||k==="to")e.va="";vSetup()});
 tutorWire(()=>{grab();if(TU.intro){TU.intro=0;say(tx(L.welcome1),e.from)}vSetup()});
 $("tuCancel").onclick=back;
 $("tuSave").onclick=()=>{grab();if(!e.name)e.name=me().name||"…";const st=store();let p=st.profiles.find(x=>x.id===(e._id||e.id));const isNew=!p||!p.setup;if(!p){p=mk(e.name,e.kid);st.profiles.push(p)}
  const lv=e._lv!==undefined?e._lv:lvSel,newLv=lv<=1?"A1":LEVELS[lv-1],pair=p.from+p.to;
  Object.assign(p,{name:e.name,kid:e.kid,from:e.from,to:e.to,va:e.va||VARIANTS[e.to][0][0],why:e.why,interests:e.interests,mins:e.mins,setup:true});
  if(isNew||pair!==p.from+p.to){setLevel(p,newLv);p.lv0=lv===0;p.unit=0}else if(e._lv!==undefined&&(newLv!==p.level||(lv===0)!==!!p.lv0)){setLevel(p,newLv);p.lv0=lv===0}
  TU.edit=null;TU.P=p;st.cur=p.id;keep();if(isNew&&lv>0&&hasKey())go("place");else{if(isNew)p.placed=true;go("home")}};
 const d=$("tuDel");if(d)d.onclick=()=>{const run=()=>{if(!confirm(L.delQ))return;const st=store();st.profiles=st.profiles.filter(x=>x.id!==e._id);if(st.cur===e._id)st.cur=null;TU.P=null;TU.edit=null;keep();go("who")};run()}}

/* ================= placement: where does the course start? ================= */
function vPlace(){const p=P();bar(t("placeT"));
 h(`<div class="card tu-center"><h2 class="tu-h2">${esc(t("placeT"))}</h2><p>${esc(t("placeSub"))}</p><div class="row"><button class="btn primary" id="tuGo">${esc(t("placeStart"))}</button><button class="btn ghost" id="tuNo">${esc(t("placeSkip"))}</button></div></div>`);
 say(t("welcome1")+" "+t("welcome2"),p.from);
 $("tuNo").onclick=()=>{p.placed=true;keep();go("home")};
 $("tuGo").onclick=async()=>{stopSay();wait(t("placePrep"));let by=null;try{by=placeBy(await checkedEx(p,placeItems(await ask(placePrompt(p),{maxTokens:3000,effort:"low"})),"placement"))}catch(e){}
  if(TU.screen!=="place")return;if(!by){p.placed=true;keep();return go("home")}
  // level by level, three questions each; the first level where fewer than two are right is where the course starts
  let li=0;const round=()=>{if(li>=LEVELS.length)return done(LEVELS.length-1,true);const lv=LEVELS[li];runItems(by[lv].slice(0,3).map(x=>Object.assign({dk:true,sk:"grammar"},x)),{silent:true,requeue:false,title:t("placeT"),onDone:st=>{if(st.first>=2){li++;round()}else done(li,false)}})};
  const done=(i,top)=>{setLevel(p,LEVELS[i]);p.lv0=false;p.placed=true;if(top)p.dial=1;keep();setSub("");
   h(`<div class="card tu-center"><p class="eyebrow">${esc(t("placeDone"))}</p><div class="tu-lvbig">${p.level}</div><p>${esc(t("placeWhy"))}</p><button class="btn primary" id="tuGo2">${esc(t("go"))}</button></div>`);const F=getFace();if(F)F.react("praise");$("tuGo2").onclick=()=>go("home")};
  round()}}
function wait(msg,sub){h(`<div class="card tu-center tu-wait"><div class="tu-spin"></div><p><b>${esc(msg)}</b></p>${sub?`<p class="muted">${esc(sub)}</p>`:""}</div>`);C.faceState("thinking")}

/* ================= overview ================= */
function vHome(){const p=P(),li=LEVELS.indexOf(p.level),due=srsDue(p).length;{const m=me();bar(`${m.name&&p.name&&p.name.toLowerCase()!==m.name.toLowerCase()?p.name+" · ":""}${cap(LN[p.from][p.to])} · ${p.level}`)}
 const u=Math.min(7,p.unit),title=unitTitle(p,p.level,u);
 h(`<div class="card tu-today"><p class="tu-meta"><span>${esc(fill(t("lessonOf"),{a:u+1,b:8}))} · ${p.level}</span><span>${esc(fill(t("minLeft"),{n:p.mins}))}</span></p><h2 class="tu-h2">${esc(title)}</h2>
  <div class="tu-path">${UNITS[p.level].map((x,i)=>`<i class="${i<p.unit?"done":i===u?"on":""}"></i>`).join("")}</div>
  <div id="tuLs"></div></div>
 <div class="tu-modes"><button class="card tu-m" id="tuMS">${IC.talk}<b>${esc(t("mSpeak"))}</b></button><button class="card tu-m" id="tuMW">${IC.write}<b>${esc(t("mWrite"))}</b></button><button class="card tu-m" id="tuMG">${IC.gram}<b>${esc(t("mGram"))}</b></button><button class="card tu-m" id="tuMV">${IC.cards}<b>${esc(t("mWords"))}</b>${due?`<span class="tu-badge">${due}</span>`:""}</button></div>
 <div class="card tu-skills"><p class="eyebrow">${esc(t("profile"))}</p><div class="tu-lvrow">${LEVELS.map((l,i)=>`<span class="${i<li?"done":i===li?"on":""}">${l}</span>`).join("")}</div>
  ${SK.map((k,i)=>{const v=skillV(p,k);return`<div class="tu-sk"><span>${esc(t("skN")[i])}</span><div class="tu-bar"><i style="width:${v===null?0:Math.round(v*100)}%"></i></div><small>${v===null?"–":Math.round(v*100)+" %"}</small></div>`}).join("")}
  <p class="muted tu-s">${esc(tn("nLessons",p.lessons))} · ${esc(tn("nWords",p.srs.length))}${p.streak>1?` · ${esc(tn("nDays",p.streak))}`:""}</p></div>
 <div class="row tu-links"><button class="btn small ghost" id="tuSw">${esc(t("switchP"))}</button><button class="btn small ghost" id="tuEd">${esc(t("edit"))}</button></div>`);
 $("tuSw").onclick=()=>go("who");$("tuEd").onclick=()=>{TU.edit=Object.assign({},p,{_id:p.id,_from:"home"});go("setup")};
 const U=window.__TU_MODES;$("tuMS").onclick=()=>U.freeTalk();$("tuMW").onclick=()=>U.freeWrite();$("tuMG").onclick=()=>U.grammar();$("tuMV").onclick=()=>U.review();
 lessonBox();
 if(TU.greeted[p.id]!==C.dayKey()){TU.greeted[p.id]=C.dayKey();sayLine("greet")}}
// the lesson button: ready, being prepared, or what is missing
// The lesson can begin at once. Its recordings need a few minutes: until they are there the voice on the device speaks, and a line says so.
let rwT=0;function recNote(p){clearTimeout(rwT);const el=$("tuRec");if(!el)return;const r=C.recComing()&&!p.mute&&p.next?C.recReady(p,p.next.les):1;el.hidden=r>=.97;if(r>=.97)return;
 el.textContent=fill(t("recNow"),{n:Math.round(r*100)});rwT=setTimeout(()=>C.recIndex(true).then(()=>{if(P()===p&&TU.screen==="home")recNote(p)}),15000)}
function lessonBox(){const p=P(),el=$("tuLs");if(!el||TU.screen!=="home")return;const U=window.__TU_MODES;
 if(!hasKey()&&!C.hasCourse(p)){el.innerHTML=`<p class="tu-warn">${esc(t("needKey"))}</p>`;return}
 const here=()=>P()===p&&$("tuLs")&&TU.screen==="home",ready=()=>{if(!here())return;const pos=p.next.pos;C.complete(p,p.next.les).catch(()=>{});try{if(TU.warmed!==p.next.key){TU.warmed=p.next.key;U.warmLesson(p.next.les,pos?undefined:"intro")}}catch(e){}$("tuLs").innerHTML=`<button class="btn primary tu-start" id="tuStart">${IC.play} ${esc(t(pos?"contLesson":"startLesson"))}</button>${pos?`<p class="muted tu-s tu-c">${esc(fill(t("stepOf"),{a:pos.i+1,b:pos.steps.length}))} <button class="tu-link" id="tuRestart">${esc(t("restartL"))}</button></p>`:""}<p class="muted tu-s tu-c" id="tuRec" hidden></p>`;recNote(p);$("tuStart").onclick=()=>U.lesson(p.next.les,!!pos);const rs=$("tuRestart");if(rs)rs.onclick=()=>{delete p.next.pos;keep();U.lesson(p.next.les)}};
 if(lessonFits(p)&&p.next.key.startsWith(C.lessonKey(p)+":"))return ready();
 const pr=prepare(p),g=TU.gen[p.id],show=()=>{if(here()&&$("tuPrepT"))$("tuPrepT").textContent=t(g&&g.phase==="check"?"checking":"prep")};
 el.innerHTML=`<div class="tu-prep"><div class="tu-spin"></div><div><b id="tuPrepT"></b><small>${esc(t("prepSub"))}</small></div></div>`;show();if(g)g.note=show;
 pr.then(ready,e=>{if(!here())return;const known=e&&["no_key","bad_key","credit","network","rate_limited"].includes(e.code),why=known?"":[e&&e.code,String(e&&e.message||"")].filter(Boolean).join(" · ").slice(0,170),again=C.takeCourse(p,true);
  $("tuLs").innerHTML=`<p class="tu-warn">${esc(known?C.whyFail(e):t("prepFail"))}</p>${why?`<p class="muted tu-s" style="overflow-wrap:anywhere">${esc(why)}</p>`:""}<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:12px"><button class="btn" id="tuRetry">${esc(t("retry"))}</button>${again?`<button class="btn" id="tuReady">${esc(t("takeReady"))}</button>`:""}</div>`;if(again)$("tuReady").onclick=()=>{C.takeCourse(p);lessonBox()};$("tuRetry").onclick=lessonBox})}

/* ================= exercises: one answer per task, checked at once, explained, and asked again later if it was wrong ================= */
const qHtml=q=>esc(q).replace(/_{3,}/g,'<span class="tu-gap"></span>');
function field(o){o=o||{};const p=P(),ks=(KEYS[p.to]||[]).filter(k=>!(p.to==="de"&&va(p)==="ch"&&k==="ß")),at=`id="tuIn" lang="${p.to}" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" placeholder="${esc(o.ph||t("typeHere"))}"`;
 return `<div class="tu-field">${o.area?`<textarea ${at} rows="${o.rows||4}">${esc(o.value||"")}</textarea>`:`<input type="text" ${at} value="${esc(o.value||"")}">`}${ks.length?`<div class="tu-keys">${ks.map(k=>`<button type="button" tabindex="-1">${k}</button>`).join("")}</div>`:""}</div>`}
function fieldWire(onEnter){const el=$("tuIn");if(!el)return el;body().querySelectorAll(".tu-keys button").forEach(b=>{b.onpointerdown=e=>e.preventDefault();b.onclick=()=>{const a=el.selectionStart??el.value.length,z=el.selectionEnd??a;el.value=el.value.slice(0,a)+b.textContent+el.value.slice(z);el.focus();try{el.setSelectionRange(a+1,a+1)}catch(e){}el.dispatchEvent(new Event("input"))}});
 if(onEnter&&el.tagName==="INPUT")el.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();onEnter()}};return el}
// the expected sentence with every word marked as heard/written or not
function marked(expected,hit){let k=0;return expected.split(/\s+/).map(tok=>{const n=words(tok).length;if(!n)return esc(tok);const ok=hit.slice(k,k+n).every(Boolean);k+=n;return`<span class="${ok?"w-ok":"w-no"}">${esc(tok)}</span>`}).join(" ")}
function runItems(items,o){o=o||{};const p=P(),skip=Math.min(items.length,o.skip||0),pre=o.pre||{},Q=items.slice(skip).map(x=>Object.assign({},x,{_try:0})),total=items.length,st={n:total,first:pre.first||0,by:JSON.parse(JSON.stringify(pre.by||{})),wrong:[],errs0:pre.errs||[],w:Object.assign({n:0,ok:0,own:0},pre.w)};let cur=null,streak=0,miss=0,idx=skip,live=true;
 const head=()=>`<div class="tu-count">${o.title?`<b>${esc(o.title)}</b>`:"<b></b>"}<span>${Math.min(idx,total)} / ${total}</span></div>`;
 const alive=()=>live&&body().contains(document.getElementById("tuItem"));
 function next(){stopSay();stopListen();if(!live)return;cur=Q.shift();if(!cur){live=false;setSub("");return o.onDone(st)}if(cur._try===0)idx++;setSub("");draw()}
 function result(ok,info){info=info||{};if(!alive())return;const first=cur._try===0;cur._try++;const k=cur.sk||o.sk||"grammar";
  if(first){const b=st.by[k]||(st.by[k]=[0,0]);b[1]++;if(ok){b[0]++;st.first++}else st.wrong.push(cur)}
  if(first&&cur._sent){st.w.n++;if(ok){st.w.ok++;if(!cur._cards&&!cur._help)st.w.own++}}      // sentences produced: how many right, how many of them without the words
  if(cur.srs)srsMark(cur.srs,ok&&first);
  if(first&&o.onItem)try{o.onItem(idx,st)}catch(e){}
  if(ok){streak++;miss=0;if(streak>=4)TU.support=false}else{cur._own=false;streak=0;miss++;if(miss>=2&&!TU.support&&!o.silent){TU.support=true;info.sup=true}if(o.requeue!==false&&cur._try<2)Q.push(cur)}
  try{if(body().contains(document.activeElement))document.activeElement.blur()}catch(e){}
  body().querySelectorAll("#tuItem input,#tuItem textarea,#tuItem button").forEach(e=>e.disabled=true);
  if(o.silent)return setTimeout(next,260);
  const F=getFace();if(F)F.react(ok?"praise":"oops");
  const fb=document.createElement("div");fb.className="tu-fb "+(ok?"ok":"no");
  fb.innerHTML=`<b>${esc(ok?pick(t("right")):t("almost"))}</b>${info.note?`<p>${esc(info.note)}</p>`:""}${info.html||""}${!ok&&info.sol?`<p>${esc(lbl("solution"))} <strong lang="${p.to}">${esc(info.sol)}</strong></p>`:""}${cur.why?`<p class="tu-why">${esc(cur.why)}</p>`:""}${info.sup?`<p class="tu-why">${esc(t("supportOn"))}</p>`:""}<button class="btn primary" id="tuNext">${esc(t("next"))}</button>`;
  body().appendChild(fb);try{fb.scrollIntoView({block:"nearest",behavior:"smooth"})}catch(e){}$("tuNext").onclick=next;
  if(info.say&&!p.mute)say(info.say,p.to,{sub:false});else if(ok&&!p.mute&&Math.random()<.3)sayLine("good")}
 // an answer that is not on the list: Claude looks at it once more (another correct solution counts). undefined = the task is gone
 async function second(x,v){if(o.silent||!hasKey())return{ok:false,why:""};const it=document.getElementById("tuItem"),b=$("tuCheck");if(b)b.disabled=true;let note=it&&it.querySelector(".tu-judge");if(it&&!note){note=document.createElement("p");note.className="muted tu-s tu-judge";it.appendChild(note)}if(note)note.textContent=t("judgeWait");C.faceState("thinking");
  let j=null;try{j=await Promise.race([ask(judgeExPrompt(p,x,v),{modelTier:"quick",maxTokens:500}),sleep(9000)])}catch(e){}C.faceState("idle");if(!alive()||cur!==x)return undefined;if(note)note.remove();return{ok:!!(j&&j.ok===true),why:j&&j.ok===false?natT(p,j.why||""):""}}
 function draw(){const x=cur,ty=x.type,card=inner=>h(head()+`<div class="card tu-q" id="tuItem">${inner}</div>`);
  // a card that is painted again after every tap keeps its place on the screen
  let drawn=false;const recard=inner=>{const it=drawn&&document.getElementById("tuItem");if(it)it.innerHTML=inner;else{card(inner);drawn=true}};
  if(ty==="mc"){const ord=x._o||(x._o=shuf(x.opts.map((_,i)=>i)));
   card(`${x.head?`<p class="eyebrow">${esc(x.head)}</p>`:""}<p class="tu-qt"${x.native?"":` lang="${p.to}"`}>${qHtml(x.q)}</p><div class="tu-opts">${ord.map(i=>`<button class="opt" data-i="${i}">${esc(x.opts[i])}</button>`).join("")}${x.dk?`<button class="opt tu-dk" data-i="-1">${esc(t("dontKnow"))}</button>`:""}</div>`);
   body().querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const i=+b.dataset.i,ok=i===x.a;if(!o.silent)body().querySelectorAll(".opt").forEach(y=>{if(+y.dataset.i===x.a)y.classList.add("good");else if(y===b)y.classList.add("bad")});else b.classList.add("on");
    result(ok,{say:x.sayT!==undefined?x.sayT:(!x.native&&/_{3}/.test(x.q)?x.q.replace(/_{3,}/,x.opts[x.a]):"")})});if(x.auto&&!p.mute)say(x.auto,p.to,{sub:false});return}
  if(ty==="gap"){const open=TU.support||C.helpStage(p)===0;card(`<p class="tu-qt" lang="${p.to}">${qHtml(x.q)}</p>${x.hint?`<p class="tu-hintl" id="tuHl"${open?"":" hidden"}>${esc(lbl("hint"))} ${esc(x.hint)}</p>`:""}${field()}<div class="row">${x.hint&&!open?`<button class="btn small ghost" id="tuHb">${esc(t("hint"))}</button>`:""}<button class="btn primary" id="tuCheck">${esc(t("check"))}</button></div>`);
   const chk=async()=>{const v=$("tuIn").value.trim();if(!v)return $("tuIn").focus();const r=matchAny(v,x.a);if(r)return result(true,{note:r==="accent"?lbl("accNote")+" "+x.a[0]:"",say:x.q.replace(/_{3,}/,x.a[0])});
    const j=await second(x,v);if(j===undefined)return;if(j.ok){x.a.push(v);return result(true,{note:t("alsoRight"),say:x.q.replace(/_{3,}/,v)})}result(false,{sol:x.a[0],note:j.why,say:x.q.replace(/_{3,}/,x.a[0])})};
   fieldWire(chk);$("tuCheck").onclick=chk;const hb=$("tuHb");if(hb)hb.onclick=()=>{$("tuHl").hidden=false;hb.remove()};return}
  if(ty==="order"){let pool=shuf(x.w.map((w,i)=>({w,i})));if(pool.map(y=>y.w).join(" ")===x.w.join(" "))pool.reverse();const sel=[];
   const paint=()=>{card(`<p class="eyebrow">${esc(t("tapWords"))}</p>${x.n?`<p class="muted">${esc(x.n)}</p>`:""}<div class="tu-line" lang="${p.to}">${sel.map((y,i)=>`<button class="tu-chip on" data-s="${i}">${esc(y.w)}</button>`).join("")||"&nbsp;"}</div><div class="tu-pool" lang="${p.to}">${pool.map((y,i)=>`<button class="tu-chip" data-p="${i}">${esc(y.w)}</button>`).join("")}</div><div class="row"><button class="btn primary" id="tuCheck"${pool.length?" disabled":""}>${esc(t("check"))}</button></div>`);
    body().querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{sel.push(pool.splice(+b.dataset.p,1)[0]);paint()});body().querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{pool.push(sel.splice(+b.dataset.s,1)[0]);paint()});
    $("tuCheck").onclick=async()=>{const v=sel.map(y=>y.w).join(" "),hit=[x.a,...(x.alt||[])].find(a=>norm(a)===norm(v));if(hit)return result(true,{say:hit});
     const j=await second(x,v);if(j===undefined)return;if(j.ok){(x.alt=x.alt||[]).push(v);return result(true,{note:t("alsoRight"),say:v})}result(false,{sol:x.a,note:j.why,say:x.a})}};paint();return}
  if(ty==="fix"){card(`<p class="eyebrow">${esc(t("fixT"))}</p><p class="tu-qt tu-wrong" lang="${p.to}">${esc(x.q)}</p>${field({value:x.q})}<div class="row"><button class="btn primary" id="tuCheck">${esc(t("check"))}</button></div>`);
   const chk=async()=>{const v=$("tuIn").value.trim();if(!v)return;const r=matchAny(v,x.a);if(r)return result(true,{note:r==="accent"?lbl("accNote")+" "+x.a[0]:"",say:x.a[0]});
    if(norm(v)===norm(x.q))return result(false,{sol:x.a[0],say:x.a[0]});const j=await second(x,v);if(j===undefined)return;if(j.ok){x.a.push(v);return result(true,{note:t("alsoRight"),say:v})}result(false,{sol:x.a[0],note:j.why,say:x.a[0]})};fieldWire(chk);$("tuCheck").onclick=chk;return}
  // ---- a whole sentence to produce (said in the new language, or written from hearing): built from word cards at the start of a
  //      language, written later – see helpStage in 02-core.js. Single words and short chunks are always written. ----
  if(ty==="translate"||ty==="dict"){const dict=ty==="dict",model=dict?x.t:x.a[0],sent=words(model).length>=3,hs=sent?C.helpStage(p):2;
   const byCards=sent&&!x._own&&(hs===0||(hs===1&&x._try>0)),offer=sent&&(hs<=1||TU.support||x._try>0);
   if(x._try===0){x._sent=sent;x._cards=byCards}
   // the cards: the words of the model sentence and two that do not belong (taken from this lesson, or from the learner's words), mixed
   const bare=w=>w.replace(/^[«"“„(¿¡]+|[.,;:!?…»"”)]+$/g,""),key=w=>fold(norm(w));
   const deck=()=>{if(x._c)return x._c;const ws=model.split(/\s+/).map(bare).filter(w=>/[\p{L}\p{N}]/u.test(w)),used=new Set((dict?[x.t]:x.a).flatMap(a=>words(a).map(fold))),L=TU.les&&TU.les.L;
    const src=L?[...L.vocab.map(v=>v.t),...L.dialogue.lines.map(l=>l.t)]:(p.srs||[]).map(v=>v.t),extra=[];
    for(const w of shuf(src.flatMap(s=>String(s||"").split(/\s+/).map(bare)))){const k=key(w);if(extra.length>=2)break;if(k.length<2||used.has(k)||!/^[\p{L}'’-]+$/u.test(w))continue;used.add(k);extra.push(w)}
    return x._c={ws,extra}};
   let left=3;const play=()=>{if(left<=0)return;left--;const l=$("tuLeft"),b=$("tuPl");if(l)l.textContent=left?tn("dictLeft",left):"";if(!left&&b)b.disabled=true;say(x.t,p.to,{sub:false})};
   const top=h1=>`<p class="eyebrow">${esc(h1)}</p>`+(dict?`<div class="row"><button class="btn" id="tuPl"${left?"":" disabled"}>${IC.play} ${esc(t("play"))}</button><small class="muted" id="tuLeft">${left&&left<3?esc(tn("dictLeft",left)):""}</small></div>`:`<p class="tu-qt">${esc(x.n)}</p>`);
   // the answer is checked the same way however it was given
   const check=async(v,st)=>{stopListen();
    if(dict){const A=align(x.t,v),extra=words(v).length-words(x.t).length,ok=A.ratio===1&&extra<=0,acc=ok&&fold(norm(v))===fold(norm(x.t))&&norm(v)!==norm(x.t);return result(ok,{html:`<p class="tu-cmp" lang="${p.to}">${marked(x.t,A.hit)}</p>`,note:acc?t("accNote"):"",say:x.t})}
    const r=matchAny(v,x.a);if(r)return result(true,{note:r==="accent"?lbl("accNote")+" "+x.a[0]:x.full&&!same(v,x.full)?x.full:"",say:x.a[0]});
    if(x.nojudge||!hasKey())return result(false,{sol:x.a[0],say:x.a[0]});$("tuCheck").disabled=true;if(st)st.textContent=t("judgeWait");C.faceState("thinking");let j=null;try{j=await ask(judgePrompt(p,x,v),{modelTier:"quick",maxTokens:500})}catch(e){}C.faceState("idle");if(!alive()||cur!==x)return;
    if(!j||typeof j.ok!=="boolean")return result(align(x.a[0],v).ratio>=.9&&words(v).length<=words(x.a[0]).length+1,{sol:x.a[0],say:x.a[0]});if(st)st.textContent="";
    const bt=j.better?tgT(p,j.better):"";result(j.ok,{sol:bt||x.a[0],note:j.ok?"":natT(p,j.why||""),say:j.ok?v:(bt||x.a[0])})};
   if(byCards){const d=deck(),pool=shuf([...d.ws,...d.extra].map((w,i)=>({w,i}))),sel=[];
    const paint=()=>{recard(top(dict?t("dictBuild"):x.head||fill(t("sayIn"),{l:LN[p.from][p.to]}))+`<div class="tu-line" lang="${p.to}">${sel.map((y,i)=>`<button class="tu-chip on" data-s="${i}">${esc(y.w)}</button>`).join("")||"&nbsp;"}</div><div class="tu-pool" lang="${p.to}">${pool.map((y,i)=>`<button class="tu-chip" data-p="${i}">${esc(y.w)}</button>`).join("")}</div><p class="muted tu-s" id="tuSt">${d.extra.length?esc(t("notAll")):""}</p><div class="row tu-wrap"><button class="btn primary" id="tuCheck"${sel.length?"":" disabled"}>${esc(t("check"))}</button><button class="btn small ghost" id="tuOwn">${esc(t("ownWrite"))}</button></div>`);
     body().querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{sel.push(pool.splice(+b.dataset.p,1)[0]);paint()});body().querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{pool.push(sel.splice(+b.dataset.s,1)[0]);paint()});
     if(dict)$("tuPl").onclick=play;$("tuOwn").onclick=()=>{stopSay();x._own=true;if(x._try===0)x._cards=false;draw()};
     $("tuCheck").onclick=()=>check(sel.map(y=>y.w).join(" "),$("tuSt"))};
    paint();if(dict)setTimeout(()=>{if(alive()&&cur===x&&left===3)play()},350);return}
   card(top(dict?t("dictT"):x.head||fill(t("sayIn"),{l:LN[p.from][p.to]}))+`${field()}<p class="muted tu-s" id="tuSt"></p><div class="tu-pool" id="tuWp" lang="${p.to}" hidden></div><div class="row tu-wrap">${!dict&&micOK()?`<button class="tu-mic small" id="tuMicA" aria-label="${esc(t("say"))}">${IC.mic}</button>`:""}<button class="btn primary" id="tuCheck">${esc(t("check"))}</button>${offer?`<button class="btn small ghost" id="tuHw">${esc(t("showWords"))}</button>`:""}</div>`);
   const chk=()=>{const v=el.value.trim();if(!v)return el.focus();check(v,$("tuSt"))},el=fieldWire(chk),mb=$("tuMicA"),hw=$("tuHw");let on=false;
   // «show the words»: the cards appear under the field; a tap writes the word into the sentence
   if(hw)hw.onclick=()=>{x._help=true;hw.remove();const d=deck(),bx=$("tuWp");bx.innerHTML=shuf([...d.ws,...d.extra]).map(w=>`<button class="tu-chip">${esc(w)}</button>`).join("");bx.hidden=false;
    bx.querySelectorAll(".tu-chip").forEach(b=>b.onclick=()=>{const v=el.value.trim();el.value=(v?v+" ":"")+b.textContent;b.disabled=true})};
   if(mb)mb.onclick=async()=>{if(on)return stopListen();on=true;
    // Building a sentence in a new language takes pauses: the microphone stays on until it is tapped again, «check» is tapped,
    // or nothing was said for a good while. What is heard is added to what already stands in the field – tapping the microphone
    // once more goes on with the sentence instead of wiping it.
    const before=el.value.trim(),put=s=>{el.value=(before&&s?before+" ":before)+s};
    const r=await listen({code:codeOf(p.to),phrases:x.a.flatMap(words),expect:x.a,tol:.5,onState:window.__TU_MODES.micState(mb,$("tuSt"),t("speakOn")),onText:put,quietMs:4000,finalMs:5000,maxMs:60000});on=false;if(!alive()||cur!==x)return;mb.classList.remove("on","busy");$("tuSt").textContent=r.err==="denied"?t("micDenied"):"";if(r.text)put(r.text)};
   $("tuCheck").onclick=chk;if(dict){$("tuPl").onclick=play;setTimeout(()=>{if(alive()&&cur===x&&left===3)play()},350)}return}
  next()}
 next();return{stop:()=>{live=false}}}

window.__TU_UI={scroller,shell,bar,prog,go,back,h,body,wait,runItems,field,fieldWire,marked,qHtml,fill,cap,IC,lessonBox};
})();
(function(){
"use strict";
if(window.TUTOR)return;
const C=window.__TU_CORE,D=window.__TU_DATA,U=window.__TU_UI;
const {TU,store,keep,P,t,tn,lbl,quo,natT,tgT,checkedEx,va,unitTitle,touchStreak,esc,pick,shuf,sleep,norm,words,align,faceLoad,faceState,getFace,say,sayLine,stopSay,setSub,warm,codeOf,listen,stopListen,micOK,hasKey,ask,whyFail,prepare,writePrompt,drillPrompt,fixEx,turnPrompt,feedbackPrompt,WLEN,skillAdd,afterLesson,setLevel,srsAdd,srsDue,errAdd,reward,$}=C;
const {LN,LEVELS,UNITS,GRAM}=D,{shell,bar,prog,go,h,body,wait,runItems,field,fieldWire,marked,fill,cap,IC}=U;
// the microphone button: it only looks switched on when every word is really being heard
const micState=(mb,st,on)=>x=>{mb.classList.toggle("on",x==="on");mb.classList.toggle("busy",x!=="on");if(st)st.textContent=x==="on"?(on||t("speakNow")):x==="load"?fill(t("hearLoad"),{n:HEAR.pct||0}):t("micWait")};
const lvI=()=>Math.max(0,LEVELS.indexOf(P().level));
const count=(title,right)=>`<div class="tu-count"><b>${esc(title)}</b><span>${right||""}</span></div>`;
const tl=()=>` lang="${P().to}"`;

/* ================= a lesson: listen → understand → words → grammar → practise → write → repeat aloud → speak ================= */
// everything Lena will say in a lesson is computed ahead, in the order it is needed (it starts while the learner is still on the overview)
// everything the tutor will say in the lesson is made ahead, in the order of the lesson (see lessonSay in 02-core.js)
const warmLesson=(L,step)=>{try{return C.warmLesson(L,P(),step?{step}:null)}catch(e){return 0}};
const errOf=x=>({better:x.type==="mc"||x.type==="gap"?x.q.replace(/_{3,}/,x.type==="mc"?x.opts[x.a]:x.a[0]):Array.isArray(x.a)?x.a[0]:x.a,why:x.why||""}),errKeep=x=>x.type!=="dict"&&!x.native&&!x.srs;
function lesson(L,resume){const p=P();stopSay();TU.screen="lesson";$("tuRoot").dataset.screen="lesson";TU.support=p.dial<=-2;
 const steps=["intro"];if(srsDue(p).length>=3)steps.push("warm");steps.push("listen","check","words","grammar","practice","write","shadow");if(hasKey()||C.scripted(L))steps.push("talk");steps.push("end");
 const LS=TU.les={L,steps,i:-1,first:0,n:0,by:{},w:{n:0,ok:0,own:0},errs:[],talk:null,write:null,shadow:null,sub:null};
 // after a break the lesson goes on where it stopped: the step, the answers so far, and how many tasks of the step were done
 const pos=resume&&p.next&&p.next.pos;if(pos&&Array.isArray(pos.steps)&&pos.i>0&&pos.i<pos.steps.length-1){Object.assign(LS,{steps:pos.steps,i:pos.i-1,first:pos.first||0,n:pos.n||0,by:pos.by||{},w:Object.assign({n:0,ok:0,own:0},pos.w),errs:pos.errs||[],talk:pos.talk||null,write:pos.write||null,shadow:pos.shadow===undefined?null:pos.shadow,sub:pos.sub||null,keepSub:true})}else if(p.next)delete p.next.pos;
 const savePos=()=>{if(TU.les!==LS||!p.next||p.next.les!==L)return;p.next.pos={steps:LS.steps,i:LS.i,first:LS.first,n:LS.n,by:LS.by,w:LS.w,errs:LS.errs,talk:LS.talk,write:LS.write,shadow:LS.shadow,sub:LS.sub};keep()};
 const run=(list,o)=>{const sub=LS.sub&&LS.sub.step===LS.i&&LS.sub.st?LS.sub:null;return runItems(list,Object.assign({},o,{skip:sub?sub.k:0,pre:sub?sub.st:null,onItem:(k,st)=>{LS.sub={step:LS.i,k,st:{first:st.first,by:st.by,w:st.w,errs:[...st.errs0,...st.wrong.filter(errKeep).map(errOf)]}};savePos()}}))};
 const on=name=>TU.les===LS&&LS.steps[LS.i]===name&&TU.screen==="lesson";
 const tally=st=>{LS.first+=st.first;LS.n+=st.n;for(const k in st.by){const b=LS.by[k]||(LS.by[k]=[0,0]);b[0]+=st.by[k][0];b[1]+=st.by[k][1]}if(st.w)for(const k in LS.w)LS.w[k]+=st.w[k]||0;LS.errs.push(...(st.errs0||[]),...st.wrong.filter(errKeep).map(errOf));LS.sub=null};
 const next=()=>{if(TU.les!==LS)return;stopSay();stopListen();LS.i++;if(LS.keepSub)LS.keepSub=false;else LS.sub=null;const s=LS.steps[LS.i];if(s!=="end")savePos();prog(LS.steps,LS.i);setSub("");bar(L.title||t("today"));
  warmLesson(L,s);                                    // what this step and the following ones need is made first
  const need=s==="practice"?"ex":s==="write"||s==="shadow"||s==="talk"?"rest":"";if(need&&L.open&&L.open[need])return hold(s,need);
  STEP[s]()};
 // rarely: the learner is faster than the lesson – the part is still being written or checked
 const hold=(s,need)=>{wait(t("prepPart"));C.complete(p,L,need).then(()=>{if(on(s)){faceState("idle");STEP[s]()}},e=>{if(!on(s))return;faceState("idle");
   h(`<div class="card tu-center"><p class="tu-warn">${esc(whyFail(e||{}))}</p><button class="btn primary" id="tuRetry">${esc(t("retry"))}</button></div>`);$("tuRetry").onclick=()=>hold(s,need)})};
 const STEP={
  intro(){h(`<div class="card tu-center"><p class="eyebrow">${esc(fill(t("lessonOf"),{a:Math.min(8,p.unit+1),b:8}))} · ${p.level}</p><h2 class="tu-h2">${esc(L.title||unitTitle(p,p.level,Math.min(7,p.unit)))}</h2><p class="tu-goal"><span>${esc(t("goal"))}</span> ${esc(L.goal)}</p><button class="btn primary" id="tuGo">${esc(t("go"))}</button></div>`);
   $("tuGo").onclick=next;say(t("goal")+" "+L.goal,p.from)},
  warm(){const all=p.srs,items=srsDue(p).slice(0,4).map(x=>{const ds=shuf(all.filter(y=>y!==x&&norm(y.t)!==norm(x.t))).slice(0,2).map(y=>y.t);return{type:"mc",head:fill(t("howSay"),{l:LN[p.from][p.to]}),q:x.n,native:true,opts:[x.t,...ds],a:0,sayT:x.t,sk:"vocab",srs:x}}).filter(x=>x.opts.length>=2);
   if(!items.length)return next();run(items,{title:t("stepWarm"),requeue:false,onDone:st=>{tally(st);next()}})},
  listen(){const lines=L.dialogue.lines,first=lines[0].who;let shown=false,tr=false,run=0;
   const paint=()=>{h(count(t("stepListen"))+`<p class="muted">${esc(L.dialogue.scene)}</p><p class="muted tu-s" id="tuLf"${shown?" hidden":""}>${esc(t("listenFirst"))}</p><div class="tu-dlg">${lines.map((x,i)=>`<button class="tu-ln${x.who===first?"":" r"}" data-i="${i}"><small>${esc(x.who)}</small><span${tl()} class="${shown?"":"tu-hid"}">${esc(x.t)}</span>${shown&&tr?`<em>${esc(x.n)}</em>`:""}</button>`).join("")}</div>
    <div class="row tu-wrap"><button class="btn" id="tuPl">${IC.play} ${esc(t(shown?"replay":"play"))}</button>${shown?`<button class="btn ghost" id="tuTr">${esc(t(tr?"hideTr":"showTr"))}</button>`:`<button class="btn ghost" id="tuSh">${esc(t("showText"))}</button>`}<button class="btn primary" id="tuGo">${esc(t("next"))}</button></div>`);
    $("tuPl").onclick=playAll;$("tuGo").onclick=next;const a=$("tuSh"),b=$("tuTr");if(a)a.onclick=()=>{shown=true;paint()};if(b)b.onclick=()=>{tr=!tr;paint()};
    body().querySelectorAll(".tu-ln").forEach(el=>el.onclick=()=>{run++;mark(+el.dataset.i);say(lines[+el.dataset.i].t,p.to,{sub:false}).then(()=>mark(-1))})};
   const mark=i=>body().querySelectorAll(".tu-ln").forEach((el,k)=>{el.classList.toggle("on",k===i);if(k===i)try{el.scrollIntoView({block:"nearest",behavior:"smooth"})}catch(e){}});
   const playAll=async()=>{const my=++run;warm(lines.slice(0,2).map(x=>x.t),p.to,2,true);for(let i=0;i<lines.length;i++){if(my!==run||!on("listen"))return;mark(i);const r=await say(lines[i].t,p.to,{sub:false,next:lines[i+1]&&lines[i+1].t});if(r==="stopped"||my!==run)return;await sleep(window.__TU_FAST?5:200)}if(on("listen"))mark(-1)};
   paint();warm(lines.slice(0,2).map(x=>x.t),p.to,2,true);sayLine("listen").then(r=>{if(r==="ok"&&on("listen"))playAll()})},
  check(){sayLine("check");run(L.check.slice(0,p.mins<=5?1:2).map(x=>Object.assign({},x,{native:true,sk:"listen"})),{title:t("stepCheck"),requeue:false,onDone:st=>{tally(st);next()}})},
  words(){h(count(t("stepWords"))+`<p class="muted tu-s">${esc(t("tapHear"))}</p><div class="tu-voc">${L.vocab.map((x,i)=>`<button class="tu-v" data-i="${i}"><b${tl()}>${esc(x.t)}</b><span>${esc(x.n)}</span>${x.ex?`<small${tl()}>${esc(x.ex)}</small>`:""}</button>`).join("")}</div><button class="btn primary" id="tuGo">${esc(t("next"))}</button>`);
   body().querySelectorAll(".tu-v").forEach(el=>el.onclick=()=>{const x=L.vocab[+el.dataset.i];say(x.t,p.to,{sub:false}).then(r=>{if(r==="ok"&&x.ex&&on("words"))say(x.ex,p.to,{sub:false})})});sayLine("words");
   $("tuGo").onclick=()=>{stopSay();const pool=shuf(L.vocab).slice(0,p.mins<=5?3:4),items=pool.map((x,i)=>{const others=shuf(L.vocab.filter(y=>y!==x));return i%2?{type:"mc",head:fill(t("howSay"),{l:LN[p.from][p.to]}),q:x.n,native:true,opts:[x.t,...others.slice(0,2).map(y=>y.t)],a:0,sayT:x.t,sk:"vocab"}:{type:"mc",head:t("meaning"),q:x.t,opts:[x.n,...others.slice(0,2).map(y=>y.n)],a:0,sayT:"",auto:x.t,sk:"vocab"}});
    run(items,{title:t("stepWords"),requeue:false,onDone:st=>{tally(st);next()}})}},
  grammar(){const g=L.grammar;h(count(t("stepGrammar"))+gramCard(g)+`<button class="btn primary" id="tuGo">${esc(t("next"))}</button>`);gramWire(g);$("tuGo").onclick=next;
   (async()=>{let r=await say((g.title?g.title+". ":"")+g.explain,p.from);for(const x of g.examples){if(r!=="ok"||!on("grammar"))return;r=await say(x.t,p.to,{tr:x.n})}})()},
  practice(){C.aheadLesson(p,L);sayLine("practice");run(L.exercises.map(x=>Object.assign({sk:x.type==="translate"?"write":"grammar"},x)),{title:t("stepPractice"),onDone:st=>{tally(st);next()}})},
  // writing: a sentence from hearing, then a small text of one's own. At the start of a language the sentence is short and
  // built from word cards, and the lesson's chunks lie ready as building blocks for the text (helpStage in 02-core.js)
  write(){const hs=C.helpStage(p),fits=max=>L.dialogue.lines.map(x=>x.t).filter(s=>{const n=words(s).length;return n>=3&&n<=max});let cand=hs===0?fits(5):[];if(!cand.length)cand=fits(lvI()<=0?7:11);
   const dict=shuf(cand).slice(0,p.mins<=10?1:2).map(s=>({type:"dict",t:s,sk:"write"}));
   const task=()=>{if(!on("write"))return;if(p.mins<=5||!L.write.task||!hasKey())return next();writeView({task:L.write.task,model:L.write.model,title:t("stepWrite"),skip:true,blocks:hs<=1?L.vocab.map(x=>x.t):null,open:hs===0,onDone:r=>{LS.write=r;next()}})};
   if(LS.sub&&LS.sub.step===LS.i&&LS.sub.dictDone)return task();
   if(dict.length)run(dict,{title:t("stepWrite"),requeue:false,onDone:st=>{tally(st);LS.sub={step:LS.i,dictDone:true};savePos();task()}});else task()},
  shadow(){const items=L.shadow.slice(0,p.mins<=5?2:3);let i=0,sum=0,tried=0;const fin=()=>{LS.shadow=tried?sum/tried:null;next()};
   const one=()=>{const x=items[i];if(!x)return fin();let tries=0,best=0,busy=false;
    h(count(t("stepShadow"),`${i+1} / ${items.length}`)+`<div class="card tu-q"><p class="eyebrow">${esc(t("shadowT"))}</p><p class="tu-qt tu-big" id="tuSh"${tl()}>${esc(x.t)}</p><p class="muted">${esc(x.n)}</p><p class="tu-s" id="tuSt">${esc(micOK()?t("tapMic"):t("noMic"))}</p><div class="tu-microw"><button class="btn ghost" id="tuRe">${IC.play}</button>${micOK()?`<button class="tu-mic" id="tuMic" aria-label="${esc(t("say"))}">${IC.mic}</button>`:""}<button class="btn" id="tuGo">${esc(t("next"))}</button></div></div>`);
    const st=$("tuSt"),mb=$("tuMic");$("tuRe").onclick=()=>{stopListen();say(x.t,p.to,{sub:false})};$("tuGo").onclick=()=>{if(tries){sum+=best;tried++}i++;one()};
    if(mb)mb.onclick=async()=>{if(busy)return stopListen();busy=true;
     const r=await listen({code:codeOf(p.to),expect:x.t,phrases:words(x.t),quietMs:1400,finalMs:500,maxMs:15000,onState:micState(mb,st),onText:s=>{st.textContent=s}});busy=false;if(!on("shadow")||!$("tuSh"))return;mb.classList.remove("on","busy");
     if(r.err==="denied"||r.err==="nomic"||r.err==="lang"){micFail(st,r);return}
     if(!r.text){st.textContent=t("tapMic");return}tries++;const A=align(x.t,r.text);best=Math.max(best,A.ratio);$("tuSh").innerHTML=marked(x.t,A.hit);
     const lvl=A.ratio>=.85?"goodPron":A.ratio>=.6?"okPron":"weakPron";st.textContent=`${lbl("heard")} ${quo(r.text)} – ${t(lvl)}`;const F=getFace();if(F)F.react(A.ratio>=.85?"praise":"nod");
     if(A.ratio>=.85||tries>=2)$("tuGo").classList.add("primary");if(A.ratio<.6&&tries<2)say(x.t,p.to,{sub:false})};
    say(x.t,p.to,{sub:false})};
   sayLine("shadow").then(()=>{if(on("shadow"))one()})},
  talk(){const rp=L.roleplay;sayLine("talk").then(()=>{if(!on("talk"))return;talk({mode:"role",scene:rp.scene,goals:rp.goals,phrases:rp.phrases,opener:rp.opener,openerN:rp.openerN,openerHint:rp.openerHint,turns:C.scripted(L)?rp.turns:null,max:p.mins<=5?3:[4,5,6,7][lvI()],onDone:r=>{LS.talk=r;next()}})})},
  end(){const acc=LS.n?LS.first/LS.n:1,lv0=p.level,u0=Math.min(7,p.unit);
   for(const k in LS.by)skillAdd(p,k,LS.by[k][0]/LS.by[k][1],LS.by[k][1]>=3?1:.6);
   if(LS.shadow!==null)skillAdd(p,"speak",LS.shadow);if(LS.talk)skillAdd(p,"speak",LS.talk.cope,1.3);
   errAdd(p,LS.errs.slice(0,4));
   srsAdd(p,L.vocab);const g=L.grammar;if(g.title){p.gr=p.gr.filter(x=>!(x.lv===lv0&&x.u===u0));p.gr.push({lv:lv0,u:u0,title:g.title,explain:g.explain,pattern:g.pattern,examples:g.examples,tip:g.tip,rule:GRAM[p.to][lv0][u0]});if(p.gr.length>40)p.gr.shift()}
   C.helpAfter(p,LS.w);                                // more or less help with writing sentences next time
   const res=afterLesson(p,acc);touchStreak(p);p.lessons++;p.next=null;const pts=reward(p,10+LS.first*2+(LS.talk?5:0)+(LS.write?5:0));TU.les=null;TU.support=false;keep();if(hasKey()||C.hasCourse(p))prepare(p).catch(()=>{});
   const msg=res.levelUp?fill(t("levelUp"),{lv:res.levelUp}):res.repeat?t("repeat"):res.move==="harder"?t("harder"):res.move==="easier"?t("easier"):"";
   const to=res.offer==="up"?LEVELS[LEVELS.indexOf(p.level)+1]:res.offer==="down"?LEVELS[LEVELS.indexOf(p.level)-1]:"";
   h(`<div class="card tu-center"><div class="tu-done">✓</div><h2 class="tu-h2">${esc(t("done"))}</h2><p class="tu-score"><b>${LS.first} / ${LS.n}</b> ${esc(t("score"))}</p>${pts?`<p class="tu-pts">${esc((typeof gainTxt==="function"?gainTxt(pts):"+"+pts)+" "+t("earned"))}</p>`:""}${msg?`<p class="tu-adapt">${esc(msg)}</p>`:""}
    ${to?`<div class="tu-offer"><p>${esc(fill(t(res.offer==="up"?"jumpQ":"downQ"),{lv:to}))}</p><div class="row"><button class="btn primary" id="tuOy">${esc(t(res.offer==="up"?"jumpYes":"downYes"))}</button><button class="btn ghost" id="tuOn">${esc(t("jumpNo"))}</button></div></div>`:""}
    <p class="muted tu-s">${esc(t("nextReady"))}</p><button class="btn primary" id="tuGo">${esc(t("home"))}</button></div>`);
   const F=getFace();if(F)F.react("praise");sayLine("bye");$("tuGo").onclick=()=>go("home");
   if(to){$("tuOn").onclick=()=>body().querySelector(".tu-offer").remove();$("tuOy").onclick=()=>{setLevel(p,to);keep();prepare(p).catch(()=>{});body().querySelector(".tu-offer").innerHTML=`<p><b>${esc(cap(LN[p.from][p.to]))} ${to}</b></p>`}}
   if(res.levelUp){try{celebrate(`${cap(LN[p.from][p.to])} ${res.levelUp}`,fill(t("levelUp"),{lv:res.levelUp}))}catch(e){}}}};
 if(LS.i>=0){bar(L.title||t("today"));prog(LS.steps,LS.i+1);h(`<div class="card tu-center"><p>${esc(C.line("back").text)}</p></div>`);sayLine("back").then(()=>{if(TU.les===LS)next()})}else next()}
// a break: Lena stops talking and listening; the learner goes on or leaves – the place is kept either way
function pause(){if(!TU.les||TU.screen!=="lesson"||$("tuPauseBox"))return;stopSay();stopListen();const LS=TU.les,el=document.createElement("div");el.className="tu-pause";el.id="tuPauseBox";
 el.innerHTML=`<div class="card tu-center"><h2 class="tu-h2">${esc(t("paused"))}</h2><p class="muted">${esc(fill(t("stepOf"),{a:LS.i+1,b:LS.steps.length}))}</p><p class="muted tu-s">${esc(t("stopNote"))}</p><button class="btn primary" id="tuGoOn">${esc(t("goOn"))}</button><button class="btn ghost" id="tuStop">${esc(t("stopSave"))}</button></div>`;
 $("tuRoot").appendChild(el);$("tuGoOn").onclick=()=>el.remove();$("tuStop").onclick=stopLesson}
function stopLesson(){const b=$("tuPauseBox");if(b)b.remove();stopSay();stopListen();TU.les=null;TU.talk=null;TU.support=false;keep();go("home")}

/* ================= grammar card (lesson and notebook) ================= */
function gramCard(g,plain){return `<div class="card tu-gr">${plain?"":`<h2 class="tu-h2">${esc(g.title)}</h2>`}<p>${esc(g.explain)}</p>${g.pattern&&g.pattern.length?`<table class="tu-tab"${tl()}>${g.pattern.map(r=>`<tr>${r.map((c,i)=>i?`<td>${esc(c)}</td>`:`<th>${esc(c)}</th>`).join("")}</tr>`).join("")}</table>`:""}
 ${g.examples&&g.examples.length?`<p class="eyebrow">${esc(t("examples"))}</p>${g.examples.map((x,i)=>`<button class="tu-ex" data-i="${i}">${IC.play}<span><b${tl()}>${esc(x.t)}</b><small>${esc(x.n)}</small></span></button>`).join("")}`:""}${g.tip?`<p class="tu-tip">${esc(g.tip)}</p>`:""}</div>`}
function gramWire(g,root){(root||body()).querySelectorAll(".tu-ex").forEach(el=>el.onclick=()=>say(g.examples[+el.dataset.i].t,P().to,{sub:false}))}

/* ================= writing: a short text that Lena corrects and explains ================= */
// o.blocks: chunks of the lesson that can be tapped into the text (shown at once with o.open, otherwise on request)
function writeView(o){const p=P(),bl=[...new Set((o.blocks||[]).map(b=>String(b||"").trim()).filter(Boolean))].slice(0,10),need=Math.max(3,Math.round(WLEN[p.level][0]*.6));if(!TU.les)bar(t("mWrite"));
 h((TU.les?count(o.title||t("mWrite")):"")+`<div class="card tu-q" id="tuItem"><p class="tu-qt">${esc(o.task)}</p><p class="eyebrow">${esc(t("wlen")[lvI()])}</p>${o.err?`<p class="tu-warn">${esc(o.err)}</p>`:""}${field({area:true,rows:5,ph:t("writePh"),value:o.value||""})}${bl.length?`<div id="tuBl"${o.open?"":" hidden"}><p class="muted tu-s">${esc(t("blocksT"))}</p><div class="tu-pool" lang="${p.to}">${bl.map(b=>`<button class="tu-chip">${esc(b)}</button>`).join("")}</div></div>`:""}<div class="row tu-wrap"><small class="muted" id="tuWc"></small><button class="btn primary" id="tuCheck">${esc(t("check"))}</button>${bl.length&&!o.open?`<button class="btn small ghost" id="tuBb">${esc(t("blocksShow"))}</button>`:""}${o.skip?`<button class="btn ghost" id="tuSk">${esc(t("skip"))}</button>`:""}</div></div>`);
 let warned=false;const el=fieldWire(),cnt=()=>{const n=words(el.value).length,short=n<need;$("tuWc").textContent=tn("nWords",n)+(short?" · "+fill(t("writeMin"),{n:need}):"");$("tuWc").classList.toggle("tu-warnc",warned&&short);return n};el.oninput=cnt;cnt();
 const sk=$("tuSk");if(sk)sk.onclick=()=>o.onDone(null);
 // a building block is added to the text; one that ends in «…» waits for the learner to finish it
 const bb=$("tuBb");if(bb)bb.onclick=()=>{o.open=true;$("tuBl").hidden=false;bb.remove()};
 if(bl.length)$("tuBl").querySelectorAll(".tu-chip").forEach(b=>b.onclick=()=>{const raw=b.textContent,open=/(…|\.\.\.)\s*$/.test(raw),w=raw.replace(/\s*(…|\.\.\.)\s*$/,""),v=el.value.replace(/\s+$/,"");el.value=(v?v+" ":"")+w+" ";cnt();if(open){el.focus();try{el.setSelectionRange(el.value.length,el.value.length)}catch(e){}}});
 $("tuCheck").onclick=async()=>{const text=el.value.trim();if(cnt()<need){warned=true;cnt();return el.focus()}
  const scr=TU.screen;wait(t("writeCheck"));let j=null;try{j=await ask(writePrompt(p,o.task+" ("+WLEN[p.level][1]+")",text),{maxTokens:1800,effort:"medium"})}catch(e){}
  if(TU.screen!==scr||!body().querySelector(".tu-wait"))return;faceState("idle");
  if(!j||typeof j.corrected!=="string")return writeView(Object.assign({},o,{value:text,err:whyFail()}));
  j.corrected=tgT(p,j.corrected);j.tip=natT(p,j.tip);j.strong=natT(p,j.strong);
  if(j.ontask===false)return writeView(Object.assign({},o,{value:text,err:j.tip||t("errLoad")}));
  // a correction is only shown if the marked words really stand in the learner's text and the better form is different
  const fixes=(Array.isArray(j.fixes)?j.fixes:[]).filter(f=>f&&typeof f.orig==="string"&&typeof f.better==="string").map(f=>({orig:f.orig,better:tgT(p,f.better),type:f.type,why:natT(p,f.why)})).filter(f=>f.orig.trim()&&f.better&&f.orig.trim()!==f.better&&text.includes(f.orig)).slice(0,8),sc=j.score||{},val=["content","grammar","vocab","spelling"].reduce((a,k)=>a+Math.max(0,Math.min(3,+sc[k]||0)),0)/12;
  skillAdd(p,"write",val,1.4);errAdd(p,fixes.filter(f=>f.type!=="sp").slice(0,3));if(LEVELS.includes(j.cefr)){p.est.push(j.cefr);if(p.est.length>6)p.est.shift()}keep();
  // mark the mistakes in the learner's own text
  const spans=[];for(const [i,f] of fixes.entries()){let k=-1,from=0;while((k=text.indexOf(f.orig,from))>=0){if(!spans.some(s=>k<s.b&&k+f.orig.length>s.a))break;from=k+1}if(k>=0)spans.push({a:k,b:k+f.orig.length,i})}
  spans.sort((x,y)=>x.a-y.a);let mine="",at=0;for(const s of spans){mine+=esc(text.slice(at,s.a))+`<mark>${esc(text.slice(s.a,s.b))}</mark>`;at=s.b}mine+=esc(text.slice(at));
  h((TU.les?count(o.title||t("mWrite")):"")+`<div class="card tu-corr">${j.strong?`<p class="tu-strong">${esc(j.strong)}</p>`:""}<p class="eyebrow">${esc(t("yourText"))}</p><p class="tu-mine"${tl()}>${mine}</p>
   <p class="eyebrow">${esc(t("corrected"))}</p><button class="tu-ex" id="tuRd">${IC.play}<span><b${tl()}>${esc(j.corrected)}</b></span></button>
   ${fixes.length?`<ul class="tu-fixes">${fixes.map(f=>`<li><span${tl()}><s>${esc(f.orig)}</s> → <b>${esc(f.better)}</b></span><i class="tu-tag">${esc(t("et")[f.type]||t("et").gr)}</i>${f.why?`<small>${esc(f.why)}</small>`:""}</li>`).join("")}</ul>`:`<p class="tu-strong">${esc(t("noErr"))}</p>`}
   ${j.tip?`<p class="tu-tip"><b>${esc(lbl("nextTip"))}</b> ${esc(j.tip)}</p>`:""}${o.model?`<details class="tu-model"><summary>${esc(t("modelAns"))}</summary><p${tl()}>${esc(o.model)}</p></details>`:""}</div><button class="btn primary" id="tuGo">${esc(t("next"))}</button>`);
  $("tuRd").onclick=()=>say(j.corrected,p.to,{sub:false});$("tuGo").onclick=()=>{stopSay();o.onDone({val,n:fixes.length})};const F=getFace();if(F)F.react(fixes.length<=1?"praise":"nod");if(j.strong&&!C.recComing())say(j.strong,p.from)}}
function freeWrite(){const p=P();TU.screen="write";$("tuRoot").dataset.screen="write";bar(t("mWrite"));
 h(`<div class="card tu-form"><p>${esc(t("writeSub"))}</p><p class="eyebrow">${esc(t("chooseTopic"))}</p><div class="tu-chips">${t("topics").slice(0,6).map((x,i)=>`<button class="tu-chip" data-i="${i}"${hasKey()?"":" disabled"}>${esc(x)}</button>`).join("")}</div>${hasKey()?"":`<p class="tu-warn">${esc(t("needKey"))}</p>`}</div>`);
 body().querySelectorAll(".tu-chip").forEach(b=>b.onclick=()=>{if(!hasKey())return;writeView({task:fill(t("writeTask"),{x:t("topics")[+b.dataset.i]}),onDone:r=>{if(r){touchStreak(p);reward(p,8);keep()}go("home")}})})}

/* ================= speaking with Lena ================= */
const tidySaid=x=>typeof x==="string"?x.trim():"";
// one failure is no reason to take the microphone away: it can be tapped again. The short word in brackets says what the device reported.
const micFail=(st,r)=>{st.textContent=t(r.err==="denied"?"micDenied":"micAgain")+(r.err!=="denied"&&TU.micErr?" ("+TU.micErr+")":"")};
function talk(o){const p=P(),k=TU.talk={mode:o.mode,scene:o.scene||"",goals:o.goals||[],phrases:o.phrases||[],topic:o.topic||"",max:o.max,hist:[],cope:[],turns:0,hint:"",busy:true,voice:false,fixes:[],done:false};let hearing=false;
 if(!TU.les)bar(t("freeTalk"));
 h((TU.les?count(t("roleT")):o.topicN?count(o.topicN):"")+`${o.mode==="role"?`<details class="card tu-scene"><summary><b>${esc(t("yourGoals"))}</b> <span>${esc(k.goals.join(" · "))}</span></summary><p>${esc(k.scene)}</p>${k.phrases.length?`<p class="eyebrow">${esc(t("useful"))}</p><div class="tu-phr">${k.phrases.map((x,i)=>`<button class="tu-chip" data-i="${i}" title="${esc(x.n)}"${tl()}>${esc(x.t)}</button>`).join("")}</div>`:""}</details>`:""}
  <div class="tu-msgs" id="tuMsgs"></div>
  <div class="tu-dock"><div class="tu-hintbox" id="tuHint" hidden></div><p class="muted tu-s" id="tuSt">${esc(micOK()?"":t("noMic"))}</p>
   <div class="tu-say">${micOK()?`<button class="tu-mic" id="tuMic" aria-label="${esc(t("say"))}">${IC.mic}</button>`:""}<div class="tu-type">${field({ph:t("writeMsg")})}<button class="tu-send" id="tuSend" aria-label="${esc(t("send"))}" title="${esc(t("send"))}">${IC.send}</button></div></div>
   <div class="row tu-wrap"><button class="btn small ghost" id="tuHelp">${esc(t("helpMe"))}</button><button class="btn small ghost" id="tuEnd">${esc(t("finish"))}</button></div></div>`);
 const msgs=$("tuMsgs"),st=$("tuSt"),inp=fieldWire(()=>send()),mb=$("tuMic"),mine=()=>TU.talk===k;
 const down=()=>{try{const m=window.__TU_UI.scroller();if(m)m.scrollTo({top:m.scrollHeight,behavior:"smooth"})}catch(e){}};
 const add=(who,text,tr)=>{const el=document.createElement("div");el.className="tu-b "+who;el.innerHTML=`<span${tl()}>${esc(text)}</span>${tr?`<em${lvI()<=1?"":" hidden"}>${esc(tr)}</em>`:""}`;if(who==="t")el.onclick=()=>{const e=el.querySelector("em");if(e)e.hidden=false;if(!k.busy&&!hearing)say(text,p.to,{sub:false})};msgs.appendChild(el);down();return el};
 const lena=async(text,tr)=>{k.hist.push({who:"t",text});add("t",text,tr);await say(text,p.to,{tr:lvI()<=1?tr:""})};
 body().querySelectorAll(".tu-phr .tu-chip").forEach(b=>b.onclick=()=>{if(!k.busy&&!hearing)say(k.phrases[+b.dataset.i].t,p.to,{tr:k.phrases[+b.dataset.i].n})});
 let why=null;
 async function reply(){let j=null;why=null;const dots=setTimeout(()=>{if(mine()&&k.busy){faceState("thinking");st.textContent=t("thinking")}},600);
  for(let a=0;a<2&&!j;a++){try{let early=false;
    const r=await sample(turnPrompt(p,k),{modelTier:"quick",maxTokens:1000,onText:({text})=>{if(early)return;const m=/"reply"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(text||"");if(!m)return;early=true;try{warm([JSON.parse('"'+m[1]+'"')],p.to,2,true)}catch(e){}}});
    const tx=String(r&&r.text||""),x=tx.indexOf("{"),y=tx.lastIndexOf("}");j=x>=0&&y>x?JSON.parse(tx.slice(x,y+1)):null;if(!j||!j.reply)j=null}catch(e){why=e;if(e&&e.code&&e.code!=="invalid_json")break}}
  clearTimeout(dots);if(mine()){st.textContent="";if(!j)faceState("idle")}return j}
 async function turn(text,spoken){if(S_)return step(text,spoken);text=String(text||"").trim();if(k.busy||k.done||!text)return;k.busy=true;{const b=$("tuRe");if(b)b.remove()}k.voice=!!spoken;k.turns++;k.hist.push({who:"u",text});const mineEl=add("u",text);$("tuHint").hidden=true;inp.value="";{const F=getFace();if(F)F.react("nod")}
  const j=await reply();if(!mine())return;
  if(!j){k.hist.pop();k.turns--;mineEl.remove();inp.value=text;st.textContent=whyFail(why||{});k.busy=false;return}
  j.reply=tgT(p,j.reply);j.tr=natT(p,j.tr);j.hint=tgT(p,j.hint);if(j.fix&&j.fix.better)j.fix={better:tgT(p,j.fix.better),why:natT(p,j.fix.why)};
  if(j.fix&&j.fix.better&&norm(j.fix.better)!==norm(text)){k.fixes.push({said:text,better:j.fix.better,why:j.fix.why||""});const f=document.createElement("div");f.className="tu-fix";f.innerHTML=`<b>${esc(lbl("better"))}</b> <span${tl()}>${esc(j.fix.better)}</span>${j.fix.why?`<small>${esc(j.fix.why)}</small>`:""}`;mineEl.appendChild(f);down()}
  if(["hard","ok","easy"].includes(j.cope))k.cope.push(j.cope);k.hint=String(j.hint||"");if(k.hint)warm([k.hint],p.to,.5);
  const over=!!j.done||k.turns>k.max;await lena(String(j.reply),String(j.tr||""));if(!mine())return;k.busy=false;if(over)return finish();if(k.voice&&micOK())hear()}
 // A role-play with lines written ahead: the tutor answers without a pause and with the recorded voice. What the learner said is looked at
 // by Claude at the same time; a correction appears under the learner's own words when it is there, it never holds up the conversation.
 const S_=o.turns&&o.turns.length?o.turns:null;if(S_)k.max=S_.length;
 async function look(text,q,el){if(!hasKey())return;let j=null;try{j=await ask(C.fixPrompt(p,k,q,text),{modelTier:"quick",maxTokens:500})}catch(e){}if(!j||!mine())return;if(["hard","ok","easy"].includes(j.cope))k.cope.push(j.cope);
  const x=j.fix;if(x&&typeof x.better==="string"&&norm(x.better)!==norm(text)){const b=tgT(p,x.better),w=natT(p,x.why||"");k.fixes.push({said:text,better:b,why:w});const f=document.createElement("div");f.className="tu-fix";f.innerHTML=`<b>${esc(lbl("better"))}</b> <span${tl()}>${esc(b)}</span>${w?`<small>${esc(w)}</small>`:""}`;if(el.isConnected)el.appendChild(f)}}
 async function step(text,spoken){text=String(text||"").trim();if(k.busy||k.done||!text)return;k.busy=true;k.voice=!!spoken;const q=k.hist.length?k.hist[k.hist.length-1].text:"",x=S_[k.turns];k.turns++;k.hist.push({who:"u",text});const el=add("u",text);$("tuHint").hidden=true;inp.value="";st.textContent="";{const F=getFace();if(F)F.react("nod")}
  k.looks=(k.looks||[]);k.looks.push(look(text,q,el));if(!x)return finish();k.hint=x.hint;await sleep(window.__TU_FAST?5:120);if(!mine())return;await lena(x.t,x.n);if(!mine())return;k.busy=false;if(k.turns>=S_.length)return finish();if(k.voice&&micOK())hear()}
 async function hear(){if(k.busy||k.done||!mb)return;if(hearing)return stopListen();hearing=true;
  const r=await listen({code:codeOf(p.to),phrases:[...k.phrases.flatMap(x=>words(x.t)),...words(k.hint),...(TU.les&&TU.les.L?TU.les.L.vocab.flatMap(x=>words(x.t)):[])],onState:micState(mb,st),onText:s=>{st.textContent=s},likely:[k.hint].filter(Boolean),quietMs:p.kid||lvI()<=1?2000:1700,finalMs:p.kid||lvI()<=1?2000:1400,maxMs:45000});hearing=false;if(!mine()||!$("tuMsgs"))return;mb.classList.remove("on","busy");
  if(r.err==="denied"||r.err==="nomic"||r.err==="lang"){micFail(st,r);return}st.textContent="";if(r.text)turn(r.text,true);else st.textContent=t("tapMic")}
 const send=()=>{stopListen();turn(inp.value,false)};$("tuSend").onclick=send;if(mb)mb.onclick=hear;
 $("tuHelp").onclick=()=>{if(k.busy)return;if(!k.hint){st.textContent=t("noHint");return}const el=$("tuHint");el.hidden=false;el.innerHTML=`${esc(lbl("hintIs"))} <b${tl()}>${esc(k.hint)}</b>`;k.cope.push("hard");stopListen();say(k.hint,p.to,{sub:false})};
 $("tuEnd").onclick=()=>finish();
 async function finish(){if(k.done)return;k.done=true;stopListen();stopSay();if(k.looks)await Promise.race([Promise.all(k.looks),sleep(4000)]);const mineN=k.hist.filter(x=>x.who==="u").length;if(!mineN){TU.talk=null;return o.onDone(null)}
  wait(t("feedbackWait"));let f=null,noF="";try{f=await ask(feedbackPrompt(p,k),{maxTokens:900,effort:"low"})}catch(e){noF=whyFail(e)}if(!mine())return;TU.talk=null;faceState("idle");f=f&&typeof f==="object"?f:{};
  f.msg=natT(p,f.msg);const N=x=>typeof x==="string"?natT(p,x):"",G=x=>typeof x==="string"?tgT(p,x):"";if(Array.isArray(f.strong))f.strong=f.strong.map(N).filter(Boolean);if(Array.isArray(f.focus))f.focus=f.focus.filter(x=>x&&x.better).map(x=>({said:tidySaid(x.said),better:G(x.better),why:N(x.why)}));if(Array.isArray(f.phrases))f.phrases=f.phrases.filter(x=>x&&x.t&&x.n).map(x=>({t:G(x.t),n:N(x.n)}));
  const cv={hard:.4,ok:.75,easy:1},cope=k.cope.length?k.cope.reduce((a,c)=>a+cv[c],0)/k.cope.length:.7;if(LEVELS.includes(f.cefr)){p.est.push(f.cefr);if(p.est.length>6)p.est.shift()}
  const focus=(Array.isArray(f.focus)&&f.focus.length?f.focus:k.fixes).filter(x=>x&&x.better).slice(0,3),strong=(Array.isArray(f.strong)?f.strong:[]).filter(x=>typeof x==="string").slice(0,3),phr=(Array.isArray(f.phrases)?f.phrases:[]).filter(x=>x&&x.t&&x.n).slice(0,3);
  errAdd(p,focus);srsAdd(p,phr);keep();
  h(count(t("feedback"))+`<div class="card tu-corr">${f.msg?`<p class="tu-strong">${esc(f.msg)}</p>`:""}${noF?`<p class="tu-warn">${esc(noF)}</p>`:""}${strong.length?`<p class="eyebrow">${esc(t("strong"))}</p><ul class="tu-list">${strong.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}
   ${focus.length?`<p class="eyebrow">${esc(t("focus"))}</p><ul class="tu-fixes">${focus.map(x=>`<li><span${tl()}>${x.said?`<s>${esc(x.said)}</s> → `:""}<b>${esc(x.better)}</b></span>${x.why?`<small>${esc(x.why)}</small>`:""}</li>`).join("")}</ul>`:""}
   ${phr.length?`<p class="eyebrow">${esc(t("newWords"))}</p><ul class="tu-list">${phr.map(x=>`<li><b${tl()}>${esc(x.t)}</b> – ${esc(x.n)}</li>`).join("")}</ul>`:""}</div><button class="btn primary" id="tuGo">${esc(t("next"))}</button>`);
  const F=getFace();if(F)F.react("praise");if(f.msg&&!C.recComing())say(f.msg,p.from);$("tuGo").onclick=()=>{stopSay();o.onDone({cope,turns:mineN})}}
 // Lena opens: with the lesson's first line, or with her own in a free conversation
 (async()=>{if(o.opener){k.hint=o.openerHint||"";await lena(o.opener,o.openerN||"");if(mine())k.busy=false;return}start()})();
 // it did not start: say why, offer to try again – and the learner may just as well begin the conversation
 async function start(){k.busy=true;const old=$("tuRe");if(old)old.remove();st.textContent=t("thinking");faceState("thinking");const j=await reply();if(!mine())return;
  if(!j){k.busy=false;st.textContent=whyFail(why||{});const b=document.createElement("button");b.className="btn small";b.id="tuRe";b.textContent=t("retry");b.onclick=()=>{if(!k.busy&&!hearing)start()};$("tuHelp").before(b);return}
  k.hint=tgT(p,j.hint||"");await lena(tgT(p,j.reply),natT(p,j.tr||""));if(mine())k.busy=false}}
function freeTalk(){const p=P();TU.screen="talk";$("tuRoot").dataset.screen="talk";bar(t("freeTalk"));
 h(`<div class="card tu-form"><p>${esc(t("freeSub"))}</p><p class="eyebrow">${esc(t("chooseTopic"))}</p><div class="tu-chips">${t("topics").map((x,i)=>`<button class="tu-chip" data-i="${i}"${hasKey()?"":" disabled"}>${esc(x)}</button>`).join("")}</div>${hasKey()?"":`<p class="tu-warn">${esc(t("needKey"))}</p>`}</div>`);
 body().querySelectorAll(".tu-chip").forEach(b=>b.onclick=()=>{if(!hasKey())return;const i=+b.dataset.i,last=i===t("topics").length-1;TU.support=false;
  talk({mode:"free",topicN:t("topics")[i],topic:last?"a topic you choose that fits the learner's interests and age":t("topics")[i],max:[5,6,8,10][lvI()],onDone:r=>{if(r){skillAdd(p,"speak",r.cope,1.3);touchStreak(p);reward(p,8);keep()}go("home")}})})}

/* ================= grammar notebook and targeted practice ================= */
function grammar(){const p=P();TU.screen="gram";$("tuRoot").dataset.screen="gram";bar(t("gramBook"));const u=Math.min(7,p.unit),now={title:unitTitle(p,p.level,u),explain:GRAM[p.to][p.level][u],rule:"",_now:true},list=p.gr.slice().reverse();
 h(`<p class="muted">${esc(list.length?t("gramSub"):t("gramEmpty"))}</p>
  ${list.map((g,i)=>`<details class="tu-gd"><summary><span><b>${esc(g.title)}</b><small>${g.lv} · ${esc(fill(t("lessonOf"),{a:g.u+1,b:8}))}</small></span></summary>${gramCard(g,true)}<button class="btn primary" data-d="${i}">${esc(t("drill"))}</button></details>`).join("")}
  ${hasKey()?`<button class="btn${list.length?"":" primary"}" id="tuNow">${esc(lbl("drill"))} ${esc(now.title)}</button>`:`<p class="tu-warn">${esc(t("needKey"))}</p>`}`);
 body().querySelectorAll(".tu-gd").forEach((d,i)=>gramWire(list[i],d));
 const drill=async g=>{if(!hasKey())return;wait(t("drillPrep"));let ex=[],er=null;try{const j=await ask(drillPrompt(p,g),{maxTokens:3000,effort:"low"});ex=await checkedEx(p,j&&j.exercises,"exercises")}catch(e){er=e}if(TU.screen!=="gram"||!body().querySelector(".tu-wait"))return;faceState("idle");
  if(ex.length<3){h(`<div class="card tu-center"><p class="tu-warn">${esc(whyFail(er||{}))}</p><div class="row"><button class="btn primary" id="tuAg">${esc(t("retry"))}</button><button class="btn" id="tuGo">${esc(t("back"))}</button></div></div>`);$("tuGo").onclick=grammar;$("tuAg").onclick=()=>drill(g);return}
  TU.support=p.dial<=-2;runItems(ex.map(x=>Object.assign({sk:"grammar"},x)),{title:g.title,onDone:st=>{skillAdd(p,"grammar",st.n?st.first/st.n:1);errAdd(p,st.wrong.slice(0,3).map(errOf));touchStreak(p);const pts=reward(p,4+st.first);keep();result(st,pts,grammar)}})};
 body().querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>drill(list[+b.dataset.d]));const n=$("tuNow");if(n)n.onclick=()=>drill(now)}
function result(st,pts,again){h(`<div class="card tu-center"><div class="tu-done">✓</div><p class="tu-score"><b>${st.first} / ${st.n}</b> ${esc(t("score"))}</p>${pts?`<p class="tu-pts">${esc((typeof gainTxt==="function"?gainTxt(pts):"+"+pts)+" "+t("earned"))}</p>`:""}<div class="row"><button class="btn primary" id="tuGo">${esc(t("home"))}</button>${again?`<button class="btn ghost" id="tuAg">${esc(t("again"))}</button>`:""}</div></div>`);
 const F=getFace();if(F)F.react("praise");sayLine("good");$("tuGo").onclick=()=>go("home");const a=$("tuAg");if(a)a.onclick=again}

/* ================= words: spaced repetition ================= */
// a word is also accepted without its article – the full form is then shown again
const ART={de:/^(der|die|das|ein|eine)\s+/i,fr:/^(le|la|les|un|une|des)\s+|^l['’]/i,pt:/^(o|a|os|as|um|uma)\s+/i,en:/^(the|a|an|to)\s+/i};
function review(){const p=P();TU.screen="words";$("tuRoot").dataset.screen="words";bar(t("review"));const due=srsDue(p).slice(0,12);
 if(due.length<1){h(`<div class="card tu-center"><h2 class="tu-h2">${esc(t("review"))}</h2><p>${esc(p.srs.length?t("noDue"):t("wordsEmpty"))}</p><button class="btn primary" id="tuGo">${esc(t("home"))}</button></div>`);$("tuGo").onclick=()=>go("home");return}
 // young words are recognised, older ones are written from memory
 const items=due.map(x=>{const ds=shuf(p.srs.filter(y=>y!==x&&norm(y.t)!==norm(x.t))).slice(0,2).map(y=>y.t);return (x.box||1)<=2&&ds.length>=2?{type:"mc",head:fill(t("howSay"),{l:LN[p.from][p.to]}),q:x.n,native:true,opts:[x.t,...ds],a:0,sayT:x.t,sk:"vocab",srs:x}:{type:"translate",head:fill(t("howSay"),{l:LN[p.from][p.to]}),n:x.n,a:[...new Set([x.t,x.t.replace(ART[p.to],"")])].filter(Boolean),full:x.t,nojudge:true,sk:"vocab",srs:x}});
 TU.support=false;runItems(items,{title:t("review"),requeue:false,onDone:st=>{skillAdd(p,"vocab",st.n?st.first/st.n:1);touchStreak(p);const pts=reward(p,Math.min(10,st.first));keep();result(st,pts)}})}

window.__TU_MODES={micState,lesson,freeTalk,freeWrite,grammar,review,pause,stopLesson,warmLesson};
window.TUTOR={open(){shell();const F=getFace();if(F){F.pause(false);F.resize()}if(!TU.started){TU.started=1;const st=store();TU.P=null;go("who")}},
 leave(){stopSay();stopListen();const F=getFace();if(F)F.pause(true)},_:C};
})();

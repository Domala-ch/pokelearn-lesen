/* PokeLearn – Sprachtutorin «Lena». Built from tutor/src – change the sources there, then run tutor/src/build.sh. */
(function(){if(document.getElementById("tuCss"))return;const s=document.createElement("style");s.id="tuCss";s.textContent="#v-tutor .tu{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere;--tu-ok:var(--good,#1f9d6b);--tu-no:var(--bad,#d9534f)}#v-tutor .tu p{margin:0}.tu-top{display:flex;align-items:center;gap:8px}.tu-ttl{flex:1;min-width:0;font-family:var(--display);font-weight:600;font-size:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tu-ic{flex:none;width:40px;height:40px;border-radius:12px;background:var(--surface);border:1px solid var(--line);display:grid;place-items:center;color:var(--ink);font-weight:700;font-size:13px}.tu-ic.off{opacity:.5}.tu-stage{position:relative;z-index:4;height:min(33vh,290px);min-height:180px;border-radius:var(--r);overflow:hidden;box-shadow:var(--shadow);transition:height .25s;background:#b9bab6}.tu-stage::after{content:\"\";position:absolute;inset:0;z-index:1;pointer-events:none;border-radius:inherit;background:radial-gradient(120% 100% at 50% 40%,rgba(0,0,0,0) 62%,rgba(18,20,26,.22) 100%)}.tu-dot,.tu-vload,.tu-sub{z-index:2}.tu[data-screen=lesson] .tu-stage,.tu[data-screen=talk] .tu-stage{position:sticky;top:-10px;height:min(27vh,230px);min-height:170px}.tu[data-screen=setup] .tu-stage{height:min(22vh,180px);min-height:140px}#v-tutor .tu.typing .tu-stage{height:118px;min-height:118px}.tu-stage canvas,.tu-still{position:absolute;inset:0;width:100%;height:100%;display:block}.tu-still{object-fit:cover;object-position:50% 18%;transition:opacity .5s}.tu-stage canvas{opacity:0;transition:opacity .5s}.tu-stage.live canvas{opacity:1}.tu-stage.live .tu-still{opacity:0}.tu-dot{position:absolute;top:10px;left:10px;display:none;gap:4px;padding:7px 9px;border-radius:99px;background:rgba(20,28,38,.6)}.tu-dot i{width:6px;height:6px;border-radius:50%;background:#fff;opacity:.5;animation:tuDot 1s infinite}.tu-dot i:nth-child(2){animation-delay:.15s}.tu-dot i:nth-child(3){animation-delay:.3s}.tu-stage[data-state=thinking] .tu-dot{display:flex}.tu-stage[data-state=listening] .tu-dot{display:flex;background:rgba(217,83,79,.9)}@keyframes tuDot{0%,100%{opacity:.35;transform:none}40%{opacity:1;transform:translateY(-2px)}}.tu-vload{position:absolute;top:10px;right:10px;font-size:12px;padding:5px 9px;border-radius:99px;background:rgba(20,28,38,.6);color:#fff}.tu-sub{position:absolute;left:8px;right:8px;bottom:8px;background:rgba(20,28,38,.74);color:#fff;border-radius:14px;padding:8px 12px;font-size:15px;line-height:1.35;max-height:48%;overflow:auto;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}.tu-sub small{display:block;opacity:.82;font-size:12.5px;margin-top:2px}.tu-prog{display:flex;gap:4px}.tu-prog i{flex:1;height:5px;border-radius:99px;background:var(--line)}.tu-prog i.done{background:var(--teal)}.tu-prog i.on{background:var(--accent)}.tu-body{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;align-content:start;min-height:120px}#v-tutor .tu>*,.tu-body>*{min-width:0;max-width:100%}.tu-h1{font-size:26px}.tu-h2{font-size:21px;line-height:1.2}.tu-s{font-size:13px}.tu-center{display:grid;grid-template-columns:minmax(0,1fr);gap:10px;justify-items:center;text-align:center}.tu-center .row{justify-content:center;flex-wrap:wrap}.tu-wrap{flex-wrap:wrap}.tu-who{display:grid;gap:10px}.tu-p{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:12px 14px}.tu-av{flex:none;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;color:#fff;font-family:var(--display);font-weight:600;font-size:21px;background:var(--muted)}.tu-pn{display:grid;min-width:0}.tu-pn b{font-size:17px}.tu-pn small{color:var(--muted);font-size:13px}.tu-add{border-style:dashed;background:transparent;box-shadow:none}.tu-add .tu-av{background:var(--surface-2);color:var(--ink)}.tu-form{display:grid;grid-template-columns:minmax(0,1fr);gap:14px}.tu-form .f{display:grid;gap:4px}.tu-chips,.tu-phr,.tu-pool,.tu-line{display:flex;flex-wrap:wrap;gap:8px}.tu-chip{max-width:100%;white-space:normal;text-align:left;padding:8px 13px;border-radius:99px;border:1.5px solid var(--line);background:var(--surface);color:var(--ink);font-size:15px}.tu-chip.on{border-color:var(--teal);background:var(--teal);color:#fff}.tu-chip:disabled{opacity:.55}.tu-lv,.tu-opts{display:grid;gap:8px}#v-tutor .opt{display:block;width:100%;text-align:left;padding:12px 14px;border-radius:14px;border:1.5px solid var(--line);background:var(--surface);color:var(--ink);font-size:16px;font-weight:500}#v-tutor .opt b{color:var(--teal);margin-right:6px}.tu-lv .opt{font-weight:500}#v-tutor .opt.on{border-color:var(--teal);box-shadow:0 0 0 2px var(--teal) inset}#v-tutor .opt.good{border-color:var(--tu-ok);background:color-mix(in srgb,var(--tu-ok) 14%,var(--surface))}#v-tutor .opt.bad{border-color:var(--tu-no);background:color-mix(in srgb,var(--tu-no) 12%,var(--surface))}#v-tutor .opt.tu-dk{color:var(--muted);border-style:dashed;text-align:center}.tu-check{display:flex;gap:10px;align-items:flex-start}.tu-check input{width:22px;height:22px;margin-top:2px}.tu-check small{display:block;color:var(--muted);font-size:13px}.tu-del{justify-self:start;color:var(--tu-no)}.tu-lvbig{font-family:var(--display);font-size:54px;font-weight:700;color:var(--teal);line-height:1}.tu-spin{width:30px;height:30px;border-radius:50%;border:3px solid var(--line);border-top-color:var(--teal);animation:tuSpin .9s linear infinite;flex:none}@keyframes tuSpin{to{transform:rotate(360deg)}}.tu-today{display:grid;gap:8px}.tu-path{display:flex;gap:5px}.tu-path i{flex:1;height:8px;border-radius:99px;background:var(--line)}.tu-path i.done{background:var(--teal)}.tu-path i.on{background:var(--accent)}.tu-start{width:100%;display:flex;justify-content:center;align-items:center;gap:8px;font-size:17px;padding:14px}.tu-prep{display:flex;gap:12px;align-items:center}.tu-prep small{display:block;color:var(--muted);font-size:13px}.tu-warn{color:var(--tu-no);font-size:14px}.tu-warnc{color:var(--tu-no)!important;font-weight:600}.tu-modes{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.tu-m{position:relative;display:grid;gap:4px;justify-items:center;padding:12px 4px;color:var(--ink)}.tu-m b{font-size:13px;font-weight:600}.tu-m svg{color:var(--teal)}.tu-badge{position:absolute;top:6px;right:6px;min-width:20px;height:20px;padding:0 5px;border-radius:99px;background:var(--accent);color:#fff;font-size:12px;font-weight:700;display:grid;place-items:center}.tu-skills{display:grid;gap:8px}.tu-lvrow{display:flex;gap:6px}.tu-lvrow span{flex:1;text-align:center;padding:5px 0;border-radius:10px;background:var(--surface-2);color:var(--muted);font-weight:700;font-size:13px}.tu-lvrow .done{background:color-mix(in srgb,var(--teal) 22%,var(--surface));color:var(--ink)}.tu-lvrow .on{background:var(--teal);color:#fff}.tu-sk{display:grid;grid-template-columns:96px 1fr 44px;gap:8px;align-items:center;font-size:14px}.tu-sk small{color:var(--muted);text-align:right;font-size:12.5px}.tu-bar{height:8px;border-radius:99px;background:var(--line);overflow:hidden}.tu-bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--teal),var(--indigo))}.tu-links{justify-content:center}.tu-count{display:flex;justify-content:space-between;align-items:baseline;font-size:14px;color:var(--muted)}.tu-count b{color:var(--ink);font-family:var(--display);font-size:16px}.tu-q{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}.tu-qt{font-size:19px;line-height:1.4;font-weight:500}.tu-big{font-size:23px;text-align:center}.tu-gap{display:inline-block;width:3.2em;border-bottom:2.5px solid var(--accent);margin:0 .15em;vertical-align:baseline;height:1em}.tu-wrong{background:color-mix(in srgb,var(--tu-no) 9%,var(--surface));border-radius:12px;padding:10px 12px}.tu-hintl{font-size:14px;color:var(--muted)}.tu-field{display:grid;gap:6px;min-width:0;flex:1}.tu-field input,.tu-field textarea{width:100%;font:inherit;font-size:17px;padding:12px 14px;border-radius:14px;border:1.5px solid var(--line);background:var(--surface);color:var(--ink)}.tu-field textarea{resize:vertical;line-height:1.45}.tu-keys{display:flex;gap:5px;overflow-x:auto;scrollbar-width:none;padding-bottom:2px}.tu-keys::-webkit-scrollbar{display:none}.tu-keys button{flex:none}.tu-keys button{min-width:34px;height:34px;border-radius:9px;border:1px solid var(--line);background:var(--surface-2);color:var(--ink);font-size:16px}.tu-line{min-height:46px;padding:8px;border-radius:14px;border:1.5px dashed var(--line);align-items:center}.tu-fb{display:grid;gap:6px;padding:14px;border-radius:var(--r);border:1.5px solid}.tu-fb.ok{border-color:var(--tu-ok);background:color-mix(in srgb,var(--tu-ok) 10%,var(--surface))}.tu-fb.no{border-color:var(--tu-no);background:color-mix(in srgb,var(--tu-no) 8%,var(--surface))}.tu-fb>b{font-family:var(--display);font-size:18px}.tu-fb.ok>b{color:var(--tu-ok)}.tu-fb.no>b{color:var(--tu-no)}.tu-why{font-size:14.5px;color:var(--muted)}.tu-fb .btn{justify-self:stretch;margin-top:4px}.tu-cmp{font-size:18px;line-height:1.5}.w-ok{color:var(--tu-ok)}.w-no{color:var(--tu-no);text-decoration:underline wavy;text-underline-offset:4px}.tu-dlg{display:grid;gap:8px}.tu-ln{display:grid;gap:2px;max-width:88%;text-align:left;padding:9px 13px;border-radius:16px 16px 16px 5px;background:var(--surface);border:1.5px solid var(--line);color:var(--ink);font-size:16.5px;justify-self:start}.tu-ln.r{justify-self:end;border-radius:16px 16px 5px 16px;background:color-mix(in srgb,var(--teal) 10%,var(--surface))}.tu-ln.on{border-color:var(--accent);box-shadow:0 0 0 2px color-mix(in srgb,var(--accent) 35%,transparent)}.tu-ln small{color:var(--muted);font-size:12px;font-weight:700}.tu-ln em{font-style:normal;color:var(--muted);font-size:13.5px}.tu-hid{filter:blur(6px);user-select:none;opacity:.7}.tu-voc{display:grid;gap:8px}.tu-v{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:2px 10px;text-align:left;padding:10px 13px;border-radius:14px;background:var(--surface);border:1.5px solid var(--line);color:var(--ink);font-size:16px}.tu-v span{color:var(--muted)}.tu-v small{grid-column:1/-1;color:var(--muted);font-size:13.5px;font-style:italic}.tu-gr{display:grid;grid-template-columns:minmax(0,1fr);gap:10px}.tu-tab{width:100%;border-collapse:collapse;font-size:16px}.tu-tab th,.tu-tab td{text-align:left;padding:7px 10px;border-bottom:1px solid var(--line)}.tu-tab th{color:var(--muted);font-weight:600;width:42%}.tu-tab td{font-weight:600}.tu-ex{display:flex;gap:10px;align-items:center;width:100%;text-align:left;padding:9px 12px;border-radius:14px;background:var(--surface-2);color:var(--ink);font-size:16px}.tu-ex svg{flex:none;color:var(--teal)}.tu-ex span{display:grid}.tu-ex small{color:var(--muted);font-size:13.5px}.tu-ex b{font-weight:600}.tu-tip{padding:10px 12px;border-radius:12px;background:color-mix(in srgb,var(--gold) 20%,var(--surface));font-size:14.5px}.tu-goal{font-size:17px}.tu-goal span{color:var(--muted)}.tu-microw{display:flex;justify-content:center;align-items:center;gap:16px}.tu-mic{flex:none;width:68px;height:68px;border-radius:50%;background:linear-gradient(140deg,var(--teal),var(--indigo));color:#fff;display:grid;place-items:center;box-shadow:var(--shadow)}.tu-mic.small{width:46px;height:46px}.tu-mic.on{background:var(--tu-no);animation:tuPulse 1.1s infinite}@keyframes tuPulse{0%{box-shadow:0 0 0 0 rgba(217,83,79,.5)}100%{box-shadow:0 0 0 16px rgba(217,83,79,0)}}.tu-scene{padding:10px 14px;font-size:14.5px}.tu-scene summary{cursor:pointer;line-height:1.35}.tu-scene summary span{color:var(--muted)}.tu-scene[open]{display:grid;gap:8px}.tu-msgs{display:grid;gap:8px;align-content:start;padding:2px;min-height:90px}.tu-dock{position:sticky;bottom:-24px;z-index:5;display:grid;gap:8px;padding:10px 0 26px;background:linear-gradient(to top,var(--bg) 82%,transparent)}.tu-b{max-width:86%;padding:9px 13px;border-radius:16px;font-size:16.5px;line-height:1.35}.tu-b.t{justify-self:start;background:var(--surface);border:1.5px solid var(--line);border-bottom-left-radius:5px}.tu-b.u{justify-self:end;background:var(--teal);color:#fff;border-bottom-right-radius:5px}.tu-b em{display:block;font-style:normal;font-size:13.5px;opacity:.75;margin-top:2px}.tu-fix{margin-top:6px;padding-top:6px;border-top:1px solid rgba(255,255,255,.35);font-size:14.5px}.tu-fix small{display:block;opacity:.85;font-size:13px}.tu-hintbox{padding:10px 12px;border-radius:12px;background:color-mix(in srgb,var(--gold) 20%,var(--surface));font-size:15px}.tu-say{display:flex;gap:10px;align-items:flex-start}.tu-say .tu-mic{width:56px;height:56px}.tu-say .tu-keys{display:none}.tu.typing .tu-say .tu-keys{display:flex}.tu-type{flex:1;display:flex;gap:8px;align-items:flex-start;min-width:0}.tu-corr{display:grid;grid-template-columns:minmax(0,1fr);gap:9px}.tu-strong{color:var(--tu-ok);font-weight:600}.tu-mine{font-size:17px;line-height:1.5}.tu-mine mark{background:color-mix(in srgb,var(--tu-no) 22%,transparent);color:inherit;border-radius:4px;padding:0 2px}.tu-fixes,.tu-list{display:grid;gap:8px;list-style:none;padding:0;margin:0}.tu-fixes li{display:grid;gap:2px;padding:8px 10px;border-radius:12px;background:var(--surface-2);font-size:15.5px}.tu-fixes s{color:var(--tu-no)}.tu-fixes b{color:var(--tu-ok)}.tu-fixes small{color:var(--muted);font-size:13.5px}.tu-tag{justify-self:start;font-style:normal;font-size:11.5px;font-weight:700;letter-spacing:.03em;text-transform:uppercase;color:var(--muted)}.tu-list li{padding-left:14px;position:relative;font-size:15px}.tu-list li:before{content:\"\";position:absolute;left:0;top:.6em;width:6px;height:6px;border-radius:50%;background:var(--teal)}.tu-model summary{cursor:pointer;color:var(--muted);font-size:14px}.tu-model p{margin-top:6px}.tu-done{width:64px;height:64px;border-radius:50%;background:var(--tu-ok);color:#fff;font-size:34px;display:grid;place-items:center}.tu-score b{font-family:var(--display);font-size:26px}.tu-pts{font-weight:700;color:var(--gold)}.tu-adapt{padding:9px 12px;border-radius:12px;background:var(--surface-2);font-size:15px}.tu-offer{display:grid;gap:8px;padding:12px;border-radius:14px;border:1.5px solid var(--teal)}.tu-gd{border:1.5px solid var(--line);border-radius:var(--r);padding:10px 12px;background:var(--surface)}.tu-gd summary{cursor:pointer}.tu-gd summary span{display:inline-grid}.tu-gd summary small{color:var(--muted);font-size:12.5px}.tu-gd[open]{display:grid;gap:10px}.tu-gd .card{box-shadow:none;padding:0;background:transparent}.tu-pause{position:fixed;inset:0;z-index:60;background:rgba(15,23,39,.6);display:grid;place-items:center;padding:24px;-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}.tu-pause .card{max-width:420px;width:100%}.tu-pause .btn{width:100%}.tu-link{background:none;border:0;padding:0;color:var(--teal);font:inherit;text-decoration:underline}.tu-c{text-align:center;margin-top:8px!important}.tu-top>*{flex-shrink:0}.tu-top .tu-ttl{flex:1 1 0;min-width:0}.tu-who,.tu-lv,.tu-opts,.tu-dlg,.tu-voc,.tu-today,.tu-skills,.tu-fixes,.tu-list,.tu-msgs,.tu-dock,.tu-field,.tu-offer,.tu-fb{grid-template-columns:minmax(0,1fr)}.tu-ln,.tu-b{overflow-wrap:anywhere}.tu-tab{table-layout:fixed}.tu-h2{overflow-wrap:break-word}.tu-sub.long{font-size:13px;line-height:1.3;padding:6px 10px}.tu-sub.long small{font-size:11.5px}.tu-sub{max-height:44%}";document.head.appendChild(s)})();
/* ===== PokeLearn-Sprachtutorin «Lena» =====
   A language course with a tutor you talk to. Built on what second-language research agrees on:
   – understandable input just above the learner's level, heard before it is read (Krashen; listening first)
   – noticing one structure per lesson, explained briefly and contrasted with the learner's own language (Schmidt; Norris & Ortega)
   – retrieval and spaced repetition instead of re-reading (Roediger & Karpicke; Leitner intervals)
   – mixed practice with immediate, explained feedback (interleaving, Rohrer; corrective feedback, Lyster & Ranta)
   – speaking in a real task with a partner who recasts errors gently (Swain's output hypothesis; Long's interaction hypothesis; task-based teaching, Ellis)
   – motivation: own goals, visible progress, praise for effort and strategy, no shaming for errors (Deci & Ryan; Dweck)
   Levels follow the Common European Framework (A1–B2). Every profile has its own languages, level and progress. */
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
/* ---- UI texts in the learner's own language ---- */
const UI={
de:{tutor:"Sprachtutorin",who:"Wer lernt heute?",whoSub:"Jede Person hat ihre eigenen Sprachen, ihr eigenes Niveau und ihren eigenen Fortschritt.",addP:"Neues Profil",setupT:"Dein Profil",name:"Name",iSpeak:"Ich spreche",iLearn:"Ich möchte lernen",variant:"Variante",myLevel:"Mein Niveau",
 lv:["Ich fange neu an","Ich kenne ein paar Wörter und Sätze","Ich schaffe einfache Gespräche","Ich komme im Alltag gut zurecht","Ich spreche fliessend und will feilen"],lvTag:["A1 · Start","A1","A2","B1","B2"],
 kid:"Profil für ein Kind",kidSub:"Kürzere Lektionen, kindgerechte Themen, Belohnung fürs Sparziel",why:"Wofür lernst du?",whyOpts:["Reisen","Schule","Arbeit","Familie und Freunde","Aus Freude"],interests:"Was interessiert dich? (freiwillig)",interestsPh:"z. B. Fussball, Kochen, Pokémon, Technik",perDay:"Wie lange pro Tag?",min:"Min.",save:"Speichern",cancel:"Abbrechen",del:"Profil löschen",delQ:"Dieses Profil mit seinem ganzen Fortschritt löschen?",
 hello:"Hallo",today:"Heutige Lektion",startLesson:"Lektion starten",again:"Nochmals üben",prep:"Lena bereitet deine Lektion vor …",prepSub:"Das dauert etwa eine halbe Minute. Sie baut sie genau für dein Niveau.",prepFail:"Die Lektion konnte nicht vorbereitet werden.",retry:"Nochmals versuchen",needKey:"Für die Tutorin braucht es den Claude-Schlüssel: Eltern › Claude eintragen.",
 freeTalk:"Frei sprechen",freeSub:"Unterhalte dich mit Lena über ein Thema deiner Wahl. Sie passt sich deinem Niveau an.",topics:["Mein Tag","Familie und Freunde","Essen","Hobbys","Reisen","Schule und Arbeit","Überrasch mich"],
 review:"Wörter wiederholen",due:"fällig",noDue:"Heute ist nichts fällig. Gut gemacht!",path:"Dein Weg",unit:"Lektion",level:"Niveau",streak:"Tage in Folge",words:"Wörter",lessons:"Lektionen",switchP:"Profil wechseln",edit:"Profil bearbeiten",
 stepIntro:"Ziel",stepWarm:"Aufwärmen",stepListen:"Zuhören",stepCheck:"Verstanden?",stepWords:"Wörter",stepGrammar:"So funktioniert es",stepPractice:"Üben",stepShadow:"Nachsprechen",stepTalk:"Sprechen",stepEnd:"Geschafft",
 goal:"Nach dieser Lektion kannst du",listenFirst:"Hör zuerst nur zu. Der Text kommt danach.",play:"Anhören",replay:"Nochmals hören",showText:"Text zeigen",showTr:"Übersetzung zeigen",hideTr:"Übersetzung verstecken",next:"Weiter",check:"Prüfen",skip:"Überspringen",
 right:["Richtig!","Genau.","Sehr gut!","Stimmt."],almost:"Fast.",solution:"Richtig ist",typeHere:"Antwort eintippen",tapWords:"Tippe die Wörter in der richtigen Reihenfolge an.",translate:"Sag es auf",say:"Sprich",orType:"oder tippen",
 shadowT:"Hör zu und sprich nach.",speakNow:"Ich höre zu …",tapMic:"Tippe auf das Mikrofon und sprich.",heard:"Ich habe gehört",noMic:"Das Mikrofon ist hier nicht verfügbar. Du kannst tippen.",micDenied:"Das Mikrofon ist gesperrt. Erlaube es in den Einstellungen des Browsers – oder tippe.",tryAgain:"Nochmals",goodPron:"Gut verständlich!",okPron:"Fast alles verstanden.",weakPron:"Noch nicht ganz. Hör nochmals zu und sprich langsam.",
 roleT:"Jetzt sprichst du",yourGoals:"Deine Aufgabe",useful:"Nützliche Sätze",helpMe:"Hilf mir",hintIs:"Du könntest sagen",finish:"Gespräch beenden",thinking:"Lena überlegt …",better:"Natürlicher",writeMsg:"Nachricht schreiben …",send:"Senden",
 feedback:"Rückmeldung von Lena",strong:"Das war stark",focus:"Darauf achten wir",newWords:"Neu für dich",done:"Lektion geschafft!",score:"richtig beim ersten Versuch",earned:"fürs Sparziel",nextReady:"Die nächste Lektion wird schon vorbereitet.",home:"Zur Übersicht",
 levelUp:"Du bist bereit für",stay:"Wir festigen das noch.",speed:"Sprechtempo",slow:"langsam",normal:"normal",quitQ:"Lektion abbrechen? Der Fortschritt dieser Lektion geht verloren.",mute:"Ton aus",unmute:"Ton an",loadingVoice:"Stimme wird geladen …",
 welcome1:"Ich bin Lena, deine Sprachtutorin.",welcome2:"Wir üben jeden Tag ein paar Minuten: zuhören, verstehen, üben und vor allem sprechen."},
fr:{tutor:"Tutrice de langue",who:"Qui apprend aujourd'hui ?",whoSub:"Chaque personne a ses langues, son niveau et ses progrès.",addP:"Nouveau profil",setupT:"Ton profil",name:"Prénom",iSpeak:"Je parle",iLearn:"Je veux apprendre",variant:"Variante",myLevel:"Mon niveau",
 lv:["Je débute","Je connais quelques mots et phrases","Je me débrouille dans des conversations simples","Je me sens à l'aise au quotidien","Je parle couramment et je veux me perfectionner"],lvTag:["A1 · début","A1","A2","B1","B2"],
 kid:"Profil pour un enfant",kidSub:"Leçons plus courtes, thèmes adaptés, récompense pour la tirelire",why:"Pourquoi apprends-tu ?",whyOpts:["Voyages","École","Travail","Famille et amis","Pour le plaisir"],interests:"Qu'est-ce qui t'intéresse ? (facultatif)",interestsPh:"p. ex. football, cuisine, Pokémon, technique",perDay:"Combien de temps par jour ?",min:"min",save:"Enregistrer",cancel:"Annuler",del:"Supprimer le profil",delQ:"Supprimer ce profil et tous ses progrès ?",
 hello:"Bonjour",today:"Leçon du jour",startLesson:"Commencer la leçon",again:"Refaire",prep:"Lena prépare ta leçon …",prepSub:"Environ une demi-minute. Elle la construit exactement pour ton niveau.",prepFail:"La leçon n'a pas pu être préparée.",retry:"Réessayer",needKey:"La tutrice a besoin de la clé Claude : Eltern › Claude.",
 freeTalk:"Conversation libre",freeSub:"Parle avec Lena d'un sujet de ton choix. Elle s'adapte à ton niveau.",topics:["Ma journée","Famille et amis","La nourriture","Loisirs","Voyages","École et travail","Surprends-moi"],
 review:"Réviser les mots",due:"à revoir",noDue:"Rien à revoir aujourd'hui. Bravo !",path:"Ton parcours",unit:"Leçon",level:"Niveau",streak:"jours de suite",words:"mots",lessons:"leçons",switchP:"Changer de profil",edit:"Modifier le profil",
 stepIntro:"Objectif",stepWarm:"Échauffement",stepListen:"Écouter",stepCheck:"Compris ?",stepWords:"Vocabulaire",stepGrammar:"Comment ça marche",stepPractice:"Exercices",stepShadow:"Répéter",stepTalk:"Parler",stepEnd:"Terminé",
 goal:"Après cette leçon, tu sais",listenFirst:"Écoute d'abord. Le texte vient après.",play:"Écouter",replay:"Réécouter",showText:"Afficher le texte",showTr:"Afficher la traduction",hideTr:"Masquer la traduction",next:"Continuer",check:"Vérifier",skip:"Passer",
 right:["Correct !","Exactement.","Très bien !","C'est ça."],almost:"Presque.",solution:"La bonne réponse",typeHere:"Écris ta réponse",tapWords:"Touche les mots dans le bon ordre.",translate:"Dis-le en",say:"Parle",orType:"ou écris",
 shadowT:"Écoute et répète.",speakNow:"Je t'écoute …",tapMic:"Touche le micro et parle.",heard:"J'ai entendu",noMic:"Le micro n'est pas disponible ici. Tu peux écrire.",micDenied:"Le micro est bloqué. Autorise-le dans les réglages du navigateur – ou écris.",tryAgain:"Encore une fois",goodPron:"Très compréhensible !",okPron:"Presque tout compris.",weakPron:"Pas encore. Réécoute et parle lentement.",
 roleT:"À toi de parler",yourGoals:"Ta mission",useful:"Phrases utiles",helpMe:"Aide-moi",hintIs:"Tu pourrais dire",finish:"Terminer la conversation",thinking:"Lena réfléchit …",better:"Plus naturel",writeMsg:"Écrire un message …",send:"Envoyer",
 feedback:"Le retour de Lena",strong:"Ce qui était bien",focus:"À travailler",newWords:"Nouveau pour toi",done:"Leçon terminée !",score:"juste du premier coup",earned:"pour la tirelire",nextReady:"La prochaine leçon se prépare déjà.",home:"Retour à l'aperçu",
 levelUp:"Tu es prêt pour",stay:"On consolide encore un peu.",speed:"Vitesse de parole",slow:"lente",normal:"normale",quitQ:"Arrêter la leçon ? Les progrès de cette leçon seront perdus.",mute:"Couper le son",unmute:"Activer le son",loadingVoice:"Chargement de la voix …",
 welcome1:"Je suis Lena, ta tutrice de langue.",welcome2:"On s'entraîne quelques minutes par jour : écouter, comprendre, pratiquer et surtout parler."},
pt:{tutor:"Tutora de línguas",who:"Quem aprende hoje?",whoSub:"Cada pessoa tem as suas línguas, o seu nível e o seu progresso.",addP:"Novo perfil",setupT:"O teu perfil",name:"Nome",iSpeak:"Eu falo",iLearn:"Quero aprender",variant:"Variante",myLevel:"O meu nível",
 lv:["Estou a começar","Conheço algumas palavras e frases","Consigo ter conversas simples","Desenrasco-me bem no dia a dia","Falo fluentemente e quero aperfeiçoar"],lvTag:["A1 · início","A1","A2","B1","B2"],
 kid:"Perfil para uma criança",kidSub:"Lições mais curtas, temas adequados, recompensa para o mealheiro",why:"Para que aprendes?",whyOpts:["Viagens","Escola","Trabalho","Família e amigos","Por gosto"],interests:"O que te interessa? (opcional)",interestsPh:"p. ex. futebol, cozinha, Pokémon, tecnologia",perDay:"Quanto tempo por dia?",min:"min",save:"Guardar",cancel:"Cancelar",del:"Apagar perfil",delQ:"Apagar este perfil e todo o seu progresso?",
 hello:"Olá",today:"Lição de hoje",startLesson:"Começar a lição",again:"Praticar outra vez",prep:"A Lena está a preparar a tua lição …",prepSub:"Demora cerca de meio minuto. Ela faz a lição à medida do teu nível.",prepFail:"Não foi possível preparar a lição.",retry:"Tentar de novo",needKey:"A tutora precisa da chave Claude: Eltern › Claude.",
 freeTalk:"Conversa livre",freeSub:"Fala com a Lena sobre um tema à tua escolha. Ela adapta-se ao teu nível.",topics:["O meu dia","Família e amigos","Comida","Passatempos","Viagens","Escola e trabalho","Surpreende-me"],
 review:"Rever palavras",due:"para rever",noDue:"Hoje não há nada para rever. Muito bem!",path:"O teu caminho",unit:"Lição",level:"Nível",streak:"dias seguidos",words:"palavras",lessons:"lições",switchP:"Mudar de perfil",edit:"Editar perfil",
 stepIntro:"Objetivo",stepWarm:"Aquecimento",stepListen:"Ouvir",stepCheck:"Percebeste?",stepWords:"Vocabulário",stepGrammar:"Como funciona",stepPractice:"Praticar",stepShadow:"Repetir",stepTalk:"Falar",stepEnd:"Feito",
 goal:"Depois desta lição consegues",listenFirst:"Primeiro ouve. O texto vem depois.",play:"Ouvir",replay:"Ouvir outra vez",showText:"Mostrar o texto",showTr:"Mostrar a tradução",hideTr:"Esconder a tradução",next:"Continuar",check:"Verificar",skip:"Saltar",
 right:["Certo!","Exatamente.","Muito bem!","Isso mesmo."],almost:"Quase.",solution:"O correto é",typeHere:"Escreve a resposta",tapWords:"Toca nas palavras pela ordem certa.",translate:"Diz em",say:"Fala",orType:"ou escreve",
 shadowT:"Ouve e repete.",speakNow:"Estou a ouvir …",tapMic:"Toca no microfone e fala.",heard:"Ouvi",noMic:"O microfone não está disponível aqui. Podes escrever.",micDenied:"O microfone está bloqueado. Autoriza-o nas definições do navegador – ou escreve.",tryAgain:"Outra vez",goodPron:"Percebe-se muito bem!",okPron:"Percebi quase tudo.",weakPron:"Ainda não. Ouve outra vez e fala devagar.",
 roleT:"Agora falas tu",yourGoals:"A tua tarefa",useful:"Frases úteis",helpMe:"Ajuda-me",hintIs:"Podias dizer",finish:"Terminar a conversa",thinking:"A Lena está a pensar …",better:"Mais natural",writeMsg:"Escrever mensagem …",send:"Enviar",
 feedback:"O comentário da Lena",strong:"O que correu bem",focus:"Vamos ter atenção a",newWords:"Novo para ti",done:"Lição concluída!",score:"certas à primeira",earned:"para o mealheiro",nextReady:"A próxima lição já está a ser preparada.",home:"Voltar ao início",
 levelUp:"Estás pronto para",stay:"Vamos consolidar mais um pouco.",speed:"Velocidade da fala",slow:"lenta",normal:"normal",quitQ:"Interromper a lição? O progresso desta lição perde-se.",mute:"Sem som",unmute:"Com som",loadingVoice:"A carregar a voz …",
 welcome1:"Sou a Lena, a tua tutora de línguas.",welcome2:"Praticamos alguns minutos por dia: ouvir, compreender, praticar e sobretudo falar."},
en:{tutor:"Language tutor",who:"Who is learning today?",whoSub:"Everyone has their own languages, level and progress.",addP:"New profile",setupT:"Your profile",name:"Name",iSpeak:"I speak",iLearn:"I want to learn",variant:"Variety",myLevel:"My level",
 lv:["I'm starting from zero","I know a few words and phrases","I can manage simple conversations","I get by well in everyday life","I'm fluent and want to polish"],lvTag:["A1 · start","A1","A2","B1","B2"],
 kid:"Profile for a child",kidSub:"Shorter lessons, child-friendly topics, reward for the savings goal",why:"Why are you learning?",whyOpts:["Travel","School","Work","Family and friends","For fun"],interests:"What are you interested in? (optional)",interestsPh:"e.g. football, cooking, Pokémon, technology",perDay:"How long per day?",min:"min",save:"Save",cancel:"Cancel",del:"Delete profile",delQ:"Delete this profile and all its progress?",
 hello:"Hello",today:"Today's lesson",startLesson:"Start lesson",again:"Practise again",prep:"Lena is preparing your lesson …",prepSub:"This takes about half a minute. She builds it exactly for your level.",prepFail:"The lesson could not be prepared.",retry:"Try again",needKey:"The tutor needs the Claude key: Eltern › Claude.",
 freeTalk:"Free conversation",freeSub:"Talk with Lena about a topic of your choice. She adapts to your level.",topics:["My day","Family and friends","Food","Hobbies","Travel","School and work","Surprise me"],
 review:"Review words",due:"due",noDue:"Nothing is due today. Well done!",path:"Your path",unit:"Lesson",level:"Level",streak:"days in a row",words:"words",lessons:"lessons",switchP:"Switch profile",edit:"Edit profile",
 stepIntro:"Goal",stepWarm:"Warm-up",stepListen:"Listen",stepCheck:"Understood?",stepWords:"Words",stepGrammar:"How it works",stepPractice:"Practise",stepShadow:"Repeat",stepTalk:"Speak",stepEnd:"Done",
 goal:"After this lesson you can",listenFirst:"Just listen first. The text comes afterwards.",play:"Listen",replay:"Listen again",showText:"Show text",showTr:"Show translation",hideTr:"Hide translation",next:"Continue",check:"Check",skip:"Skip",
 right:["Correct!","Exactly.","Very good!","That's right."],almost:"Almost.",solution:"The correct answer is",typeHere:"Type your answer",tapWords:"Tap the words in the right order.",translate:"Say it in",say:"Speak",orType:"or type",
 shadowT:"Listen and repeat.",speakNow:"I'm listening …",tapMic:"Tap the microphone and speak.",heard:"I heard",noMic:"The microphone is not available here. You can type.",micDenied:"The microphone is blocked. Allow it in the browser settings – or type.",tryAgain:"Again",goodPron:"Easy to understand!",okPron:"Understood almost everything.",weakPron:"Not quite yet. Listen again and speak slowly.",
 roleT:"Now you speak",yourGoals:"Your task",useful:"Useful phrases",helpMe:"Help me",hintIs:"You could say",finish:"End conversation",thinking:"Lena is thinking …",better:"More natural",writeMsg:"Write a message …",send:"Send",
 feedback:"Lena's feedback",strong:"What went well",focus:"What we'll watch",newWords:"New for you",done:"Lesson complete!",score:"right first time",earned:"for the savings goal",nextReady:"The next lesson is already being prepared.",home:"Back to overview",
 levelUp:"You are ready for",stay:"Let's consolidate a little more.",speed:"Speaking speed",slow:"slow",normal:"normal",quitQ:"Quit the lesson? This lesson's progress will be lost.",mute:"Sound off",unmute:"Sound on",loadingVoice:"Loading the voice …",
 welcome1:"I'm Lena, your language tutor.",welcome2:"We practise a few minutes a day: listening, understanding, practising and above all speaking."}};
/* ---- what Lena says between the steps, in each language she teaches (used in the learner's language at A1, in the new language from A2) ---- */
const SAY={
de:{greet:"Hallo {n}! Schön, dass du da bist.",listen:"Hör gut zu.",check:"Mal sehen, was du verstanden hast.",words:"Das sind die wichtigen Wörter.",grammar:"Schau, so funktioniert das.",practice:"Jetzt bist du dran.",shadow:"Hör zu und sprich mir nach.",talk:"Und jetzt sprechen wir zusammen.",good:["Sehr gut!","Genau so.","Super gemacht!","Prima!"],almost:["Fast. Schau nochmals.","Noch nicht ganz."],again:"Versuch es nochmals.",bye:"Das war gute Arbeit, {n}. Bis morgen!"},
fr:{greet:"Bonjour {n} ! Contente de te voir.",listen:"Écoute bien.",check:"Voyons ce que tu as compris.",words:"Voici les mots importants.",grammar:"Regarde, ça marche comme ça.",practice:"À toi maintenant.",shadow:"Écoute et répète après moi.",talk:"Et maintenant, on parle ensemble.",good:["Très bien !","C'est ça.","Bravo !","Parfait !"],almost:["Presque. Regarde encore.","Pas tout à fait."],again:"Essaie encore une fois.",bye:"C'était du bon travail, {n}. À demain !"},
pt:{greet:"Olá {n}! Que bom ver-te.",listen:"Ouve com atenção.",check:"Vamos ver o que percebeste.",words:"Estas são as palavras importantes.",grammar:"Repara, funciona assim.",practice:"Agora és tu.",shadow:"Ouve e repete comigo.",talk:"E agora vamos conversar.",good:["Muito bem!","Isso mesmo.","Boa!","Perfeito!"],almost:["Quase. Vê outra vez.","Ainda não."],again:"Tenta outra vez.",bye:"Bom trabalho, {n}. Até amanhã!"},
en:{greet:"Hello {n}! Nice to see you.",listen:"Listen carefully.",check:"Let's see what you understood.",words:"These are the important words.",grammar:"Look, this is how it works.",practice:"Now it's your turn.",shadow:"Listen and repeat after me.",talk:"And now let's talk together.",good:["Very good!","That's it.","Well done!","Great!"],almost:["Almost. Look again.","Not quite."],again:"Try again.",bye:"That was good work, {n}. See you tomorrow!"}};
/* ---- the course: eight can-do units per level; titles [de, fr, pt, en] ---- */
const UNITS={
A1:[["Sich begrüssen und vorstellen","Se saluer et se présenter","Cumprimentar e apresentar-se","Greeting and introducing yourself"],["Familie und Menschen","La famille et les gens","A família e as pessoas","Family and people"],["Zahlen, Uhrzeit, Tagesablauf","Les nombres, l'heure, la journée","Números, horas, o dia a dia","Numbers, time, daily routine"],["Essen und Trinken bestellen","Commander à manger et à boire","Pedir comida e bebida","Ordering food and drink"],["Zuhause und in der Stadt: Wo ist was?","À la maison et en ville : où est quoi ?","Em casa e na cidade: onde fica?","At home and in town: where is it?"],["Einkaufen, Preise, Kleider","Les achats, les prix, les vêtements","Compras, preços, roupa","Shopping, prices, clothes"],["Freizeit und Verabredungen","Les loisirs et les rendez-vous","Tempos livres e combinar encontros","Free time and making plans"],["Wetter und das letzte Wochenende","La météo et le week-end dernier","O tempo e o fim de semana passado","Weather and last weekend"]],
A2:[["Unterwegs: Billett, Fahrplan, Weg","En route : billet, horaire, chemin","Em viagem: bilhete, horário, caminho","Getting around: tickets, timetables, directions"],["Erzählen, was passiert ist","Raconter ce qui s'est passé","Contar o que aconteceu","Telling what happened"],["Gesundheit: beim Arzt, in der Apotheke","La santé : chez le médecin, à la pharmacie","Saúde: no médico, na farmácia","Health: at the doctor's, at the pharmacy"],["Schule und Arbeit beschreiben","Décrire l'école et le travail","Descrever a escola e o trabalho","Describing school and work"],["Einladen, zusagen, absagen","Inviter, accepter, refuser","Convidar, aceitar, recusar","Inviting, accepting, declining"],["Vergleichen und auswählen","Comparer et choisir","Comparar e escolher","Comparing and choosing"],["Pläne und Vorhaben","Projets et intentions","Planos e intenções","Plans and intentions"],["Menschen, Gefühle, Erlebnisse","Les gens, les émotions, les expériences","Pessoas, sentimentos, experiências","People, feelings, experiences"]],
B1:[["Erlebnisse ausführlich erzählen","Raconter en détail","Contar experiências em pormenor","Telling stories in detail"],["Meinungen: zustimmen, widersprechen, begründen","Opinions : approuver, contredire, justifier","Opiniões: concordar, discordar, justificar","Opinions: agreeing, disagreeing, giving reasons"],["Medien, Technik, Gewohnheiten","Médias, technologie, habitudes","Media, tecnologia, hábitos","Media, technology, habits"],["Probleme lösen und höflich reklamieren","Résoudre des problèmes et réclamer poliment","Resolver problemas e reclamar com educação","Solving problems and complaining politely"],["Ausbildung und Beruf: Pläne, Bewerbung","Formation et métier : projets, candidature","Formação e profissão: planos, candidatura","Education and work: plans, applications"],["Was wäre, wenn …? Wünsche und Träume","Et si … ? Souhaits et rêves","E se …? Desejos e sonhos","What if …? Wishes and dreams"],["Umwelt und Gesellschaft","Environnement et société","Ambiente e sociedade","Environment and society"],["Filme, Bücher, Musik: zusammenfassen und empfehlen","Films, livres, musique : résumer et recommander","Filmes, livros, música: resumir e recomendar","Films, books, music: summarising and recommending"]],
B2:[["Aktuelle Themen differenziert diskutieren","Discuter l'actualité avec nuance","Discutir temas atuais com nuance","Discussing current topics with nuance"],["Abläufe und Zusammenhänge erklären","Expliquer des processus","Explicar processos","Explaining processes"],["Verhandeln und Lösungen finden","Négocier et trouver des solutions","Negociar e encontrar soluções","Negotiating and finding solutions"],["Abstrakte Themen: Werte, Zukunft der Arbeit","Sujets abstraits : valeurs, avenir du travail","Temas abstratos: valores, futuro do trabalho","Abstract topics: values, the future of work"],["Berichten, was andere gesagt haben","Rapporter les paroles des autres","Relatar o que outros disseram","Reporting what others said"],["Überzeugend argumentieren","Argumenter de façon convaincante","Argumentar de forma convincente","Arguing a case"],["Redewendungen und Stilebenen","Expressions et registres","Expressões idiomáticas e registos","Idioms and register"],["Ein Projekt präsentieren und verteidigen","Présenter et défendre un projet","Apresentar e defender um projeto","Presenting and defending a project"]]};
// the structure each unit makes the learner notice, per language learned (instructions for lesson writing, in English)
const GRAM={
de:{A1:["sein, heissen, kommen aus; W-questions; verb in second position","possessive articles mein/dein/sein/ihr; nominative; plural of family words","separable verbs (aufstehen, anfangen); time expressions with um/am; regular present tense","accusative with ein/kein/der; mögen and möchten","dative after in/an/auf/neben for location; es gibt + accusative","adjectives after sein; dieser/welcher; prices and plurals","modal verbs können/wollen/müssen and the sentence bracket","Perfekt with haben and sein (common verbs); war/hatte"],
 A2:["two-way prepositions: wohin (accusative) vs wo (dative); mit dem Zug, zu Fuss","Perfekt of irregular and separable verbs; Präteritum of sein/haben/modals","imperative; sollen; reflexive verbs (sich fühlen)","subordinate clauses with weil and dass (verb at the end)","wenn vs als; verbs with dative (helfen, gefallen)","comparative and superlative; adjective endings after ein/der in nominative and accusative","Futur with werden; um … zu; present for future plans","relative clauses in nominative and accusative"],
 B1:["Präteritum in narration; Plusquamperfekt; nachdem/bevor","obwohl, trotzdem, deshalb, während; expressing opinion with dass","passive voice in present and Präteritum","Konjunktiv II for polite requests (könnten, würden, hätte gern)","infinitive with zu; indirect questions (ob, wann)","Konjunktiv II for unreal conditions (wenn ich … wäre, würde ich …)","genitive and prepositions wegen/trotz/während","relative clauses with prepositions; was/wo as relative"],
 B2:["nominal style vs verbal style; complex connectors (indem, sofern, zumal)","passive with modal verbs; sich lassen + infinitive; sein + zu","Konjunktiv II in the past (hätte … sollen); regrets","participles as adjectives (extended attributes)","Konjunktiv I for reported speech","two-part connectors (je … desto, sowohl … als auch, weder … noch, zwar … aber)","modal particles (doch, ja, mal, eben); formal vs informal register","text structure and complex noun phrases in presentations"]},
fr:{A1:["être, s'appeler, venir de; intonation and est-ce que questions; tu vs vous","avoir; possessive adjectives mon/ma/mes; gender of nouns","present tense of -er verbs; telling the time; se lever (reflexive, basic)","partitive articles du/de la/des and pas de; aimer + le/la/les","il y a; prepositions of place; à/au/en with places","adjective agreement and position; ce/cette/ces; quel; prices","pouvoir, vouloir; futur proche (aller + infinitif)","passé composé with avoir (regular verbs and faire, voir, prendre)"],
 A2:["passé composé with être and agreement; y; prepositions with transport","imparfait vs passé composé (first contrast)","impératif; reflexive verbs; devoir, il faut","direct and indirect object pronouns le/la/les/lui/leur","futur simple; si + présent","comparatif and superlatif","futur simple vs futur proche; quand + futur","relative pronouns qui, que, où"],
 B1:["narrative tenses together; plus-que-parfait","subjonctif présent after il faut que and opinions (je ne pense pas que)","pronouns en and y; order of two pronouns","conditionnel présent for politeness and advice","expressing cause, consequence and purpose (puisque, donc, pour que)","si + imparfait → conditionnel présent","passive voice; nominalisation","relative pronouns dont, lequel; gérondif"],
 B2:["subjonctif vs indicatif after verbs of opinion, doubt, feeling","passive and pronominal passive (se vendre)","conditionnel passé; si + plus-que-parfait; regrets","participe présent, concession (bien que, quoique, avoir beau)","discours rapporté and sequence of tenses","advanced logical connectors (or, néanmoins, en revanche, d'autant plus que)","registers (familier, courant, soutenu); mise en relief (c'est … qui/que)","nominalisation and complex sentences in formal speech"]},
pt:{A1:["ser, estar, chamar-se, ser de; questions; tu vs você/o senhor","ter; possessives o meu/a minha; gender and plural","present tense of regular -ar/-er/-ir verbs; telling the time; levantar-se","gostar de with contractions (do, da, dos, das); no/na; querer","haver (há); estar/ficar for location; prepositions of place with contractions","adjective agreement; demonstratives este/esse/aquele; quanto custa","poder, querer; ir + infinitive for the near future","pretérito perfeito simples (regular verbs, ser/ir, ter, fazer)"],
 A2:["ir/vir with a/para/de and transport (de comboio, a pé)","pretérito perfeito vs imperfeito (first contrast)","imperative; reflexive verbs; dever, ter de","object pronouns (o/a/lhe/me/te) and their position","future with ir; se + present; quando + future subjunctive (first contact)","comparatives and superlatives (mais … do que, o mais …)","futuro simples; plans with pensar em, tencionar","relative pronouns que, onde, quem"],
 B1:["imperfeito vs perfeito in narration; mais-que-perfeito composto","presente do conjuntivo after opinions, wishes and doubt","personal infinitive","condicional and imperfeito de cortesia for polite requests","cause, consequence and purpose (como, por isso, para + infinitivo pessoal, para que)","se + imperfeito do conjuntivo → condicional","passive voice; passive with se","relative clauses with prepositions; cujo"],
 B2:["choice of conjuntivo tenses after conjunctions (embora, caso, a não ser que)","passive, impersonal se and impersonal constructions","condicional composto; se + mais-que-perfeito do conjuntivo; regrets","gerúndio vs a + infinitivo; participle clauses","discurso indireto and sequence of tenses","advanced connectors; futuro do conjuntivo in formal use","register and pronoun placement (próclise, ênclise, mesóclise)","nominalisation and complex sentences in formal speech"]},
en:{A1:["to be; subject pronouns; yes/no and wh-questions","have got; possessive 's; my/your/his/her","present simple with he/she/it -s; adverbs of frequency; telling the time","a/an/some/any; countable and uncountable; like + -ing; would like","there is/there are; prepositions of place","this/that/these/those; how much/how many; adjectives before nouns","can; want to; be going to for plans","past simple (regular and common irregular verbs); was/were"],
 A2:["present continuous vs present simple","past simple irregular verbs; past continuous (first contact)","should, must, have to; imperatives","object pronouns; because/so/but; present perfect with ever/never","will vs going to; first conditional","comparatives and superlatives","future forms and time clauses (when, as soon as)","relative clauses with who/which/that; present perfect for experience vs past simple"],
 B1:["past simple, past continuous and past perfect in narration","linking words although, however, whereas; giving opinions","used to; present perfect continuous","polite requests and indirect questions","gerund vs infinitive","second conditional; wish + past","passive voice in several tenses","non-defining relative clauses; recommending (you should, it's worth -ing)"],
 B2:["hedging and modals of speculation (might, must have, can't have)","advanced passive; causative have/get","third and mixed conditionals","participle clauses","reported speech and reporting verbs","discourse markers; emphasis with inversion and cleft sentences (first contact)","idioms, phrasal verbs and register","nominalisation and signposting in presentations"]}};
window.__TU_DATA={LANGS,LN,LNEN,VARIANTS,VARN,SRCODE,LEVELS,UI,SAY,UNITS,GRAM};
})();
(function(){
"use strict";
if(window.TUTOR)return;
const X={
de:{otherLang:"Für eine weitere Sprache legst du ein neues Profil an.",skN:["Hören","Wortschatz","Grammatik","Schreiben","Sprechen"],placeT:"Kurze Einstufung",placeSub:"Lena stellt dir ein paar Fragen, damit dein Kurs auf dem richtigen Niveau beginnt. Wenn du etwas nicht weisst, ist das völlig in Ordnung – tippe dann auf «Weiss ich nicht».",placeStart:"Einstufung starten",placeSkip:"Ohne Einstufung beginnen",dontKnow:"Weiss ich nicht",placePrep:"Lena bereitet die Einstufung vor …",placeDone:"Dein Startniveau",placeWhy:"Lena passt das Niveau danach laufend an: Fällt dir etwas leicht, wird es anspruchsvoller – und umgekehrt.",go:"Los geht's",
 stepWrite:"Schreiben",dictT:"Hör zu und schreib, was du hörst.",dictLeft:"Noch {n}-mal anhören",writeT:"Schreibaufgabe",writePh:"Schreib hier …",writeMin:"Mindestens {n} Wörter",writeCheck:"Lena liest deinen Text …",corrected:"So ist es richtig",yourText:"Dein Text",noErr:"Kein Fehler – stark!",et:{sp:"Rechtschreibung",gr:"Grammatik",wo:"Wortstellung",vo:"Wortwahl"},modelAns:"Beispiel zeigen",nextTip:"Darauf achten",
 fixT:"In diesem Satz steckt ein Fehler. Schreib den Satz richtig.",mSpeak:"Sprechen",mWrite:"Schreiben",mGram:"Grammatik",mWords:"Wörter",writeSub:"Schreib einen kurzen Text. Lena korrigiert ihn und erklärt jeden Fehler.",gramSub:"Übe gezielt eine Regel, die du schon kennst.",gramBook:"Mein Grammatik-Heft",gramEmpty:"Nach deiner ersten Lektion findest du hier alle Regeln zum Nachschlagen und Üben.",drill:"Üben",drillPrep:"Lena stellt Übungen zusammen …",
 easier:"Lena macht die nächste Lektion etwas leichter.",harder:"Das fiel dir leicht – die nächste Lektion wird anspruchsvoller.",repeat:"Dieses Ziel üben wir nochmals, mit einer neuen Situation.",jumpQ:"Du lernst schneller als der Kurs. Möchtest du direkt zu {lv} wechseln?",jumpYes:"Ja, wechseln",jumpNo:"Hier weitermachen",downQ:"Dieses Niveau fordert dich im Moment sehr. Sollen wir zuerst {lv} festigen?",downYes:"Ja, festigen",
 hint:"Tipp",accNote:"Achte auf die Akzente und Sonderzeichen",judgeWait:"Lena prüft …",profile:"Dein Stand",chooseTopic:"Wähle ein Thema",writeTask:"Schreib über das Thema «{x}».",wlen:["2–3 kurze Sätze","4–5 Sätze","etwa 60 Wörter","etwa 110 Wörter"],supportOn:"Ich helfe dir jetzt etwas mehr.",tapHear:"Tippe ein Wort an, um es zu hören.",meaning:"Was bedeutet das?",howSay:"Wie heisst das auf {l}?",pts:"Punkte",stopMic:"Fertig",correctIs:"Richtig",youWrote:"Du",listenAll:"Alles anhören",scene:"Situation",rule:"Regel",examples:"Beispiele",open:"offen",lessonOf:"Lektion {a} von {b}",minLeft:"ca. {n} Min.",errLoad:"Das hat gerade nicht geklappt.",back:"Zurück",practice:"Üben",newP:"Wer bist du?",allSkills:"Jede Lektion trainiert Hören, Wortschatz, Grammatik, Schreiben und Sprechen."},
fr:{otherLang:"Pour une autre langue, crée un nouveau profil.",skN:["Écoute","Vocabulaire","Grammaire","Écriture","Oral"],placeT:"Petit test de niveau",placeSub:"Lena te pose quelques questions pour que ton cours commence au bon niveau. Si tu ne sais pas, ce n'est pas grave : touche « Je ne sais pas ».",placeStart:"Commencer le test",placeSkip:"Commencer sans test",dontKnow:"Je ne sais pas",placePrep:"Lena prépare le test …",placeDone:"Ton niveau de départ",placeWhy:"Ensuite, Lena adapte le niveau en continu : si c'est facile, ça devient plus exigeant – et inversement.",go:"C'est parti",
 stepWrite:"Écrire",dictT:"Écoute et écris ce que tu entends.",dictLeft:"Encore {n} écoute(s)",writeT:"Exercice d'écriture",writePh:"Écris ici …",writeMin:"Au moins {n} mots",writeCheck:"Lena lit ton texte …",corrected:"La version correcte",yourText:"Ton texte",noErr:"Aucune faute – bravo !",et:{sp:"Orthographe",gr:"Grammaire",wo:"Ordre des mots",vo:"Choix des mots"},modelAns:"Voir un exemple",nextTip:"À surveiller",
 fixT:"Il y a une erreur dans cette phrase. Écris la phrase correcte.",mSpeak:"Parler",mWrite:"Écrire",mGram:"Grammaire",mWords:"Mots",writeSub:"Écris un petit texte. Lena le corrige et explique chaque faute.",gramSub:"Entraîne une règle que tu connais déjà.",gramBook:"Mon cahier de grammaire",gramEmpty:"Après ta première leçon, tu trouveras ici toutes les règles à revoir et à pratiquer.",drill:"S'exercer",drillPrep:"Lena prépare des exercices …",
 easier:"Lena rend la prochaine leçon un peu plus facile.",harder:"C'était facile pour toi – la prochaine leçon sera plus exigeante.",repeat:"On retravaille cet objectif, dans une nouvelle situation.",jumpQ:"Tu apprends plus vite que le cours. Veux-tu passer directement au niveau {lv} ?",jumpYes:"Oui, passer",jumpNo:"Continuer ici",downQ:"Ce niveau est très exigeant en ce moment. On consolide d'abord le niveau {lv} ?",downYes:"Oui, consolider",
 hint:"Indice",accNote:"Attention aux accents",judgeWait:"Lena vérifie …",profile:"Où tu en es",chooseTopic:"Choisis un sujet",writeTask:"Écris sur le sujet « {x} ».",wlen:["2–3 phrases courtes","4–5 phrases","environ 60 mots","environ 110 mots"],supportOn:"Je t'aide un peu plus maintenant.",tapHear:"Touche un mot pour l'entendre.",meaning:"Qu'est-ce que ça veut dire ?",howSay:"Comment dit-on cela en {l} ?",pts:"points",stopMic:"Terminé",correctIs:"Correct",youWrote:"Toi",listenAll:"Tout écouter",scene:"Situation",rule:"Règle",examples:"Exemples",open:"à faire",lessonOf:"Leçon {a} sur {b}",minLeft:"env. {n} min",errLoad:"Ça n'a pas marché.",back:"Retour",practice:"S'exercer",newP:"Qui es-tu ?",allSkills:"Chaque leçon entraîne l'écoute, le vocabulaire, la grammaire, l'écriture et l'oral."},
pt:{otherLang:"Para outra língua, cria um novo perfil.",skN:["Ouvir","Vocabulário","Gramática","Escrita","Fala"],placeT:"Pequeno teste de nível",placeSub:"A Lena faz-te algumas perguntas para o curso começar no nível certo. Se não souberes, não faz mal: toca em «Não sei».",placeStart:"Começar o teste",placeSkip:"Começar sem teste",dontKnow:"Não sei",placePrep:"A Lena está a preparar o teste …",placeDone:"O teu nível inicial",placeWhy:"Depois, a Lena vai ajustando o nível: se for fácil, fica mais exigente – e vice-versa.",go:"Vamos lá",
 stepWrite:"Escrever",dictT:"Ouve e escreve o que ouves.",dictLeft:"Podes ouvir mais {n} vez(es)",writeT:"Exercício de escrita",writePh:"Escreve aqui …",writeMin:"Pelo menos {n} palavras",writeCheck:"A Lena está a ler o teu texto …",corrected:"A versão correta",yourText:"O teu texto",noErr:"Nenhum erro – muito bem!",et:{sp:"Ortografia",gr:"Gramática",wo:"Ordem das palavras",vo:"Escolha de palavras"},modelAns:"Ver um exemplo",nextTip:"Atenção a",
 fixT:"Há um erro nesta frase. Escreve a frase correta.",mSpeak:"Falar",mWrite:"Escrever",mGram:"Gramática",mWords:"Palavras",writeSub:"Escreve um pequeno texto. A Lena corrige-o e explica cada erro.",gramSub:"Treina uma regra que já conheces.",gramBook:"O meu caderno de gramática",gramEmpty:"Depois da primeira lição, encontras aqui todas as regras para rever e praticar.",drill:"Praticar",drillPrep:"A Lena está a preparar exercícios …",
 easier:"A Lena vai tornar a próxima lição um pouco mais fácil.",harder:"Foi fácil para ti – a próxima lição será mais exigente.",repeat:"Vamos praticar este objetivo outra vez, numa situação nova.",jumpQ:"Estás a aprender mais depressa do que o curso. Queres passar já para o nível {lv}?",jumpYes:"Sim, passar",jumpNo:"Continuar aqui",downQ:"Este nível está a ser muito exigente. Consolidamos primeiro o nível {lv}?",downYes:"Sim, consolidar",
 hint:"Dica",accNote:"Atenção aos acentos",judgeWait:"A Lena está a verificar …",profile:"O teu progresso",chooseTopic:"Escolhe um tema",writeTask:"Escreve sobre o tema «{x}».",wlen:["2–3 frases curtas","4–5 frases","cerca de 60 palavras","cerca de 110 palavras"],supportOn:"Agora ajudo-te um pouco mais.",tapHear:"Toca numa palavra para a ouvir.",meaning:"O que significa?",howSay:"Como se diz isto em {l}?",pts:"pontos",stopMic:"Pronto",correctIs:"Correto",youWrote:"Tu",listenAll:"Ouvir tudo",scene:"Situação",rule:"Regra",examples:"Exemplos",open:"por fazer",lessonOf:"Lição {a} de {b}",minLeft:"aprox. {n} min",errLoad:"Não funcionou desta vez.",back:"Voltar",practice:"Praticar",newP:"Quem és tu?",allSkills:"Cada lição treina a audição, o vocabulário, a gramática, a escrita e a fala."},
en:{otherLang:"For another language, create a new profile.",skN:["Listening","Vocabulary","Grammar","Writing","Speaking"],placeT:"Quick placement",placeSub:"Lena asks you a few questions so your course starts at the right level. If you don't know something, that's fine – tap “I don't know”.",placeStart:"Start placement",placeSkip:"Start without placement",dontKnow:"I don't know",placePrep:"Lena is preparing the placement …",placeDone:"Your starting level",placeWhy:"After that Lena keeps adjusting the level: if something is easy it gets more demanding – and the other way round.",go:"Let's go",
 stepWrite:"Write",dictT:"Listen and write what you hear.",dictLeft:"{n} more listen(s)",writeT:"Writing task",writePh:"Write here …",writeMin:"At least {n} words",writeCheck:"Lena is reading your text …",corrected:"The correct version",yourText:"Your text",noErr:"No mistakes – great!",et:{sp:"Spelling",gr:"Grammar",wo:"Word order",vo:"Word choice"},modelAns:"Show an example",nextTip:"Watch out for",
 fixT:"There is one mistake in this sentence. Write the sentence correctly.",mSpeak:"Speak",mWrite:"Write",mGram:"Grammar",mWords:"Words",writeSub:"Write a short text. Lena corrects it and explains every mistake.",gramSub:"Practise a rule you already know.",gramBook:"My grammar notebook",gramEmpty:"After your first lesson you will find all the rules here to look up and practise.",drill:"Practise",drillPrep:"Lena is putting exercises together …",
 easier:"Lena will make the next lesson a little easier.",harder:"That was easy for you – the next lesson will be more demanding.",repeat:"We'll practise this goal once more, in a new situation.",jumpQ:"You are learning faster than the course. Would you like to move straight to {lv}?",jumpYes:"Yes, move up",jumpNo:"Continue here",downQ:"This level is very demanding right now. Shall we consolidate {lv} first?",downYes:"Yes, consolidate",
 hint:"Hint",accNote:"Watch the accents and special characters",judgeWait:"Lena is checking …",profile:"Where you are",chooseTopic:"Choose a topic",writeTask:"Write about the topic “{x}”.",wlen:["2–3 short sentences","4–5 sentences","about 60 words","about 110 words"],supportOn:"I'll help you a bit more now.",tapHear:"Tap a word to hear it.",meaning:"What does this mean?",howSay:"How do you say this in {l}?",pts:"points",stopMic:"Done",correctIs:"Correct",youWrote:"You",listenAll:"Listen to all",scene:"Situation",rule:"Rule",examples:"Examples",open:"open",lessonOf:"Lesson {a} of {b}",minLeft:"about {n} min",errLoad:"That didn't work just now.",back:"Back",practice:"Practise",newP:"Who are you?",allSkills:"Every lesson trains listening, vocabulary, grammar, writing and speaking."}};
for(const l in X)Object.assign(window.__TU_DATA.UI[l],X[l]);
// special characters of each language, offered under every writing field
window.__TU_DATA.KEYS={de:["ä","ö","ü","ß","Ä","Ö","Ü"],fr:["é","è","ê","à","ç","ù","â","î","ô","û","ë","ï","œ","É"],pt:["ã","õ","á","é","í","ó","ú","â","ê","ô","à","ç"],en:[]};
})();
// pausing, stopping and resuming a lesson
(function(){const X={"de": {"pauseB": "Pause", "paused": "Lektion pausiert", "goOn": "Weitermachen", "stopSave": "Für heute beenden", "stopNote": "Dein Stand ist gespeichert. Beim nächsten Mal geht es genau hier weiter.", "contLesson": "Lektion fortsetzen", "restartL": "Von vorne beginnen", "stepOf": "Schritt {a} von {b}", "back": "Schön, dass du wieder da bist. Wir machen genau hier weiter."}, "fr": {"pauseB": "Pause", "paused": "Leçon en pause", "goOn": "Continuer", "stopSave": "Arrêter pour aujourd'hui", "stopNote": "Ta progression est enregistrée. La prochaine fois, tu reprends exactement ici.", "contLesson": "Reprendre la leçon", "restartL": "Recommencer au début", "stepOf": "Étape {a} sur {b}", "back": "Contente de te revoir. On reprend exactement ici."}, "pt": {"pauseB": "Pausa", "paused": "Lição em pausa", "goOn": "Continuar", "stopSave": "Parar por hoje", "stopNote": "O teu progresso fica guardado. Da próxima vez continuas exatamente aqui.", "contLesson": "Continuar a lição", "restartL": "Recomeçar do início", "stepOf": "Passo {a} de {b}", "back": "Que bom ver-te de novo. Continuamos exatamente aqui."}, "en": {"pauseB": "Pause", "paused": "Lesson paused", "goOn": "Continue", "stopSave": "Stop for today", "stopNote": "Your progress is saved. Next time you continue exactly here.", "contLesson": "Continue lesson", "restartL": "Start from the beginning", "stepOf": "Step {a} of {b}", "back": "Good to see you again. We'll continue right here."}};for(const l in X){const b=X[l].back;delete X[l].back;Object.assign(window.__TU_DATA.UI[l],X[l]);window.__TU_DATA.SAY[l].back=b}})();
// the courses are this person's languages (the person is signed in with the app's profile)
(function(){const X={"de": {"who": "Was willst du heute lernen?", "whoSub": "Für jede Sprache gibt es einen eigenen Kurs mit eigenem Niveau und Fortschritt.", "addP": "Weitere Sprache lernen", "setupT": "Was willst du lernen?", "delQ": "Diesen Kurs mit seinem ganzen Fortschritt löschen?", "switchP": "Andere Sprache", "edit": "Kurs anpassen", "otherLang": "Für eine weitere Sprache legst du einen neuen Kurs an.", "del": "Kurs löschen", "kid": "Kurs für ein Kind"}, "fr": {"who": "Que veux-tu apprendre aujourd'hui ?", "whoSub": "Chaque langue a son propre cours, avec son niveau et ses progrès.", "addP": "Apprendre une autre langue", "setupT": "Que veux-tu apprendre ?", "delQ": "Supprimer ce cours et tous ses progrès ?", "switchP": "Autre langue", "edit": "Modifier le cours", "otherLang": "Pour une autre langue, crée un nouveau cours.", "del": "Supprimer le cours", "kid": "Cours pour un enfant"}, "pt": {"who": "O que queres aprender hoje?", "whoSub": "Cada língua tem o seu próprio curso, com o seu nível e progresso.", "addP": "Aprender outra língua", "setupT": "O que queres aprender?", "delQ": "Apagar este curso e todo o seu progresso?", "switchP": "Outra língua", "edit": "Editar curso", "otherLang": "Para outra língua, cria um novo curso.", "del": "Apagar curso", "kid": "Curso para uma criança"}, "en": {"who": "What do you want to learn today?", "whoSub": "Every language has its own course, with its own level and progress.", "addP": "Learn another language", "setupT": "What do you want to learn?", "delQ": "Delete this course and all its progress?", "switchP": "Other language", "edit": "Edit course", "otherLang": "For another language, create a new course.", "del": "Delete course", "kid": "Course for a child"}};for(const l in X)Object.assign(window.__TU_DATA.UI[l],X[l])})();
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
function mk(name,kid){return{id:uid(),name:name||"",kid:!!kid,from:"de",to:kid?"fr":"en",va:"",level:"A1",lv0:true,setup:false,placed:false,why:"",interests:"",mins:kid?10:15,unit:0,units:{},srs:[],errs:[],gr:[],sk:{},dial:0,rec:[],est:[],streak:0,last:"",lessons:0,next:null,slow:true,mute:false,day:{k:"",pts:0}}}
function fixP(p){const d=mk();for(const k in d)if(p[k]===undefined)p[k]=d[k];return p}
function store(){if(!S.tutor||!Array.isArray(S.tutor.profiles)){const has=S.name&&S.name!=="Spieler";S.tutor={v:1,cur:null,profiles:has?[mk(S.name,!(typeof FAM!=="undefined"&&FAM.role()==="eltern"))]:[]}}S.tutor.profiles.forEach(fixP);return S.tutor}
const keep=()=>{try{save()}catch(e){}};
const P=()=>TU.P;
const t=k=>{const p=TU.edit||TU.P,l=UI[(p&&p.from)||"de"]||UI.de;return l[k]!==undefined?l[k]:UI.de[k]};
const lvI=p=>LEVELS.indexOf((p||P()).level);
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
function faceLoad(){if(faceP)return faceP;const cv=$("tuCanvas");if(!cv)return Promise.resolve(null);
 faceP=(async()=>{try{const m=await import(BASE+"face.js?v=4");const f=new m.TutorFace(cv);await f.load(BASE+"lena/?v=4");FACE=f;FMOD=m;const st=$("tuStage");if(st)st.classList.add("live");try{new ResizeObserver(()=>{if(FACE)FACE.resize()}).observe(cv)}catch(e){}return f}catch(e){FACE=null;return null}})();
 return faceP}
function faceState(s){if(FACE)FACE.setState(s);const el=$("tuStage");if(el)el.dataset.state=s}
window.addEventListener("resize",()=>{if(FACE)FACE.resize()});
document.addEventListener("visibilitychange",()=>{if(FACE)FACE.pause(document.visibilityState!=="visible"||!viewOn())});
const viewOn=()=>{const v=$("v-tutor");return !!(v&&v.classList.contains("on"))};

/* ================= Lena's voice: the PokeLearn voice on the device (same model as the dictations), always the woman's voice ================= */
const VOICE="F3",PAD=.12;
let sayTok=0,curCtl=null;
const liveOK=()=>{try{return typeof LIVE!=="undefined"&&LIVE.ok()}catch(e){return false}};
function speed(p){p=p||P()||{};const i=Math.max(0,LEVELS.indexOf(p.level));return p.slow===false?(i<=0?.92:1):(i<=0?.82:i===1?.88:.95)}
function setSub(text,tr){const el=$("tuSub");if(!el)return;if(!text){el.hidden=true;el.innerHTML="";return}el.hidden=false;el.classList.toggle("long",(String(text).length+(tr?String(tr).length:0))>64);el.innerHTML=`<span>${esc(text)}</span>${tr?`<small>${esc(tr)}</small>`:""}`}
function stopSay(){sayTok++;try{if(curCtl&&curCtl.stop)curCtl.stop()}catch(e){}curCtl=null;try{if(typeof PEL!=="undefined"&&PEL&&!PEL.paused)PEL.pause()}catch(e){}try{speechSynthesis.cancel()}catch(e){}if(FACE)FACE.stopSpeaking();faceState("idle")}
const splitSay=text=>{const out=[];String(text).replace(/\s+/g," ").trim().split(/(?<=[.!?…])\s+/).forEach(s=>{if(!s)return;if(out.length&&(out[out.length-1].length<28||s.length<14))out[out.length-1]+=" "+s;else out.push(s)});return out.length?out:[String(text)]};
// a stand-in loudness curve for the device voice (its sound cannot be read): syllables at a normal pace
function fakePcm(text,rate){const sr=1000,dur=Math.max(.5,text.length/(15*(rate||1))),a=new Float32Array(Math.floor(dur*sr));for(let i=0;i<a.length;i++){const s=i/sr;a[i]=(.06+.05*Math.sin(s*31)+.03*Math.sin(s*77))*(Math.sin(s*Math.PI*2*4.2)>-.6?1:.05)}return{a,sr,dur}}
function devVoice(lang,code){try{const vs=speechSynthesis.getVoices().filter(v=>v.lang&&v.lang.toLowerCase().startsWith(lang));if(!vs.length)return null;
  const fem=/female|frau|femme|mulher|anna|petra|audrey|amelie|amélie|marie|joana|catarina|luciana|fernanda|samantha|serena|kate|karen|moira|helena|sara|ellen|flo|sandy|shelley|google/i,c=code.toLowerCase();
  return vs.find(v=>v.lang.toLowerCase()===c&&fem.test(v.name))||vs.find(v=>fem.test(v.name))||vs.find(v=>v.lang.toLowerCase()===c)||vs[0]}catch(e){return null}}
function devSpeak(text,lang,code,rate){return new Promise(res=>{try{if(!("speechSynthesis" in window))return res("none");const u=new SpeechSynthesisUtterance(text);const v=devVoice(lang,code);if(v)u.voice=v;u.lang=v?v.lang:code;u.rate=rate;let done=false;const fin=r=>{if(done)return;done=true;clearTimeout(to);res(r)};u.onend=()=>fin("ok");u.onerror=()=>fin("err");const to=setTimeout(()=>fin("ok"),window.__TU_FAST?30:text.length*120/rate+4000);speechSynthesis.speak(u)}catch(e){res("err")}})}
const codeOf=(lang,p)=>{p=p||P()||{};const m=SRCODE[lang]||{};return m[lang===p.to?va(p):Object.keys(m)[0]]||Object.values(m)[0]||lang};
/* ---- a natural flow of speech ----
   The voice is computed on the device and needs about as long as the sentence lasts. So that she does not stop to "think"
   between sentences: (1) everything that can be known ahead is computed ahead, (2) a long sentence is cut at a comma into
   pieces of similar length, so the next piece is ready while the current one is heard, (3) pieces that are ready are joined
   and played in one go, (4) the sound shaping is done ahead too, and (5) the waiting dots only show after half a second. */
function flow(text){const out=[];for(const s of splitSay(text)){if(s.length>46){const m=[...s.matchAll(/[,;:–—]\s+/g)].map(x=>x.index+x[0].length).filter(k=>k>=14&&s.length-k>=14);
   if(m.length){const mid=s.length/2,k=m.reduce((a,b)=>Math.abs(b-mid)<Math.abs(a-mid)?b:a);out.push(s.slice(0,k).trim(),s.slice(k).trim());continue}}out.push(s)}return out}
const READY=new Map();
function prep(text,lang){const sp=speed(),k=lang+"|"+sp+"|"+text;let e=READY.get(k);if(e)return e;e={done:false,a:null};
 e.pr=LIVE.synth(text,lang,sp,VOICE).then(async a=>{if(!a||!a.length){READY.delete(k);return null}const sr=a.sr||24000;let fx=a;try{fx=await voiceFx(a,sr)}catch(x){}e.a={raw:a,fx,sr};e.done=true;return e.a},()=>{READY.delete(k);return null});
 READY.set(k,e);if(READY.size>24)READY.delete(READY.keys().next().value);return e}
// prepare sentences ahead so Lena answers without a pause; with now=true they are made ready to play at once
function warm(texts,lang,prio,now){try{if(!liveOK()||!texts||(P()||{}).mute)return;const L=texts.filter(Boolean).flatMap(flow);if(!L.length)return;if(now)L.forEach(s=>prep(s,lang));else LIVE.warm(L,lang,speed(),prio||1,VOICE)}catch(e){}}
function warmLines(){const p=P();if(!p)return;const useTo=LEVELS.indexOf(p.level)>=1,lang=useTo?p.to:p.from,L=[];for(const k of ["listen","check","words","grammar","practice","shadow","talk","good","almost","bye","back"]){const v=SAY[lang][k];(Array.isArray(v)?v:[v]).forEach(x=>L.push(String(x).replace("{n}",p.name)))}warm(L,lang,.4)}
// while the voice model loads the first time, show how far it is
let vloadT=0;function voiceWatch(){if(vloadT)return;vloadT=setInterval(()=>{const el=$("tuVload");if(!el||!viewOn()){clearInterval(vloadT);vloadT=0;return}let st="";try{st=LIVE.stage()||""}catch(e){}const on=/lädt|compile|espeak/.test(st);el.hidden=!on;if(on)el.textContent=t("loadingVoice")+(/\d/.test(st)?" "+st.replace(/[^\d %]/g,"").trim():"")},700)}
// say(text, lang, {tr, sub:false, next}) – resolves when she has finished ("ok") or was interrupted ("stopped")
async function say(text,lang,o){o=o||{};text=String(text||"").trim();if(!text)return"ok";const tok=++sayTok,p=P()||{},code=codeOf(lang,p);
 if(o.sub!==false)setSub(text,o.tr);
 if(p.mute){faceState("idle");await sleep(window.__TU_FAST?10:Math.min(6000,900+text.length*45));return tok===sayTok?"ok":"stopped"}
 try{acUnlock()}catch(e){}
 const sp=speed(p);
 if(liveOK()){voiceWatch();const parts=flow(text),E=parts.map(s=>prep(s,lang));if(o.next)try{flow(String(o.next)).forEach(s=>prep(s,lang))}catch(e){}
  let i=0,started=false;const dots=setTimeout(()=>{if(tok===sayTok&&!started)faceState("thinking")},500);
  while(i<parts.length){const a=await Promise.race([E[i].pr,sleep(i?20000:12000).then(()=>"late")]);if(tok!==sayTok){clearTimeout(dots);return"stopped"}
   // the voice is not ready in time (first download, slow phone): the device voice takes over
   if(a==="late"||(!a&&!liveOK())){clearTimeout(dots);return sayDev(parts.slice(i).join(" "),lang,code,sp,tok)}
   if(!a){i++;continue}
   let j=i+1;while(j<parts.length&&E[j].done)j++;                       // everything that is ready is heard without a gap
   const seg=E.slice(i,j).map(e=>e.a),sr=seg[0].sr,gap=Math.round(sr*.17),txt=parts.slice(i,j).join(" ");
   const cat=k=>{if(seg.length===1)return seg[0][k];const out=new Float32Array(seg.reduce((n,x)=>n+x[k].length,0)+gap*(seg.length-1));let at=0;for(const x of seg){out.set(x[k],at);at+=x[k].length+gap}return out};
   const raw=cat("raw"),fx=cat("fx"),ctl={};curCtl=ctl;clearTimeout(dots);started=true;
   if(o.sub!==false&&!o.tr&&parts.length>1)setSub(txt);
   if(FACE&&FMOD){try{FACE.speak(FMOD.lipTrack(txt,lang,raw,sr),()=>ctl.clock?ctl.clock():-1)}catch(e){}}faceState("speaking");
   const r=await playPCM(fx,sr,{pad:i?.03:PAD,fx:false,ctl});if(tok!==sayTok||r==="interrupted")return"stopped";i=j}
  clearTimeout(dots);if(FACE)FACE.stopSpeaking();faceState("idle");return"ok"}
 return sayDev(text,lang,code,sp,tok)}
async function sayDev(text,lang,code,sp,tok){const f=fakePcm(text,sp),t0=performance.now();if(FACE&&FMOD){try{FACE.speak(FMOD.lipTrack(text,lang,f.a,f.sr),()=>(performance.now()-t0)/1000-.15)}catch(e){}}faceState("speaking");
 await devSpeak(text,lang,code,sp);if(tok!==sayTok)return"stopped";if(FACE)FACE.stopSpeaking();faceState("idle");return"ok"}
// Lena's fixed lines: in the learner's own language at A1, in the new language from A2 (with the translation below)
function line(key){const p=P(),useTo=LEVELS.indexOf(p.level)>=1,lang=useTo?p.to:p.from;let s=SAY[lang][key];if(Array.isArray(s))s=pick(s);s=String(s).replace("{n}",p.name);
 let tr="";if(useTo){let x=SAY[p.from][key];if(Array.isArray(x))x=x[0];tr=String(x).replace("{n}",p.name)}return{text:s,lang,tr}}
const sayLine=key=>{const l=line(key);return say(l.text,l.lang,{tr:l.tr})};

/* ================= listening: the device's speech recognition, one turn at a time =================
   Lessons from the reading part: several guesses per phrase, the expected words are given as hints where the browser
   supports it, the recogniser is restarted when it stops by itself, and a blocked microphone falls back to typing. */
const SRC=window.SpeechRecognition||window.webkitSpeechRecognition;
let srBlocked=false,noPhrases=false,REC=null;
const micOK=()=>!!SRC&&!srBlocked;
function stopListen(){if(REC)REC.stop()}
function listen(o){o=o||{};return new Promise(res=>{if(!micOK())return res({text:"",err:srBlocked?"denied":"nomic"});stopSay();let r;try{r=new SRC()}catch(e){srBlocked=true;return res({text:"",err:"nomic"})}
 r.lang=o.code;r.continuous=true;r.interimResults=true;try{r.maxAlternatives=3}catch(e){}
 if(!noPhrases&&window.SpeechRecognitionPhrase&&"phrases" in r&&o.phrases&&o.phrases.length){try{const seen=new Set(),ph=[];o.phrases.forEach(w=>{const k=w.toLowerCase();if(w.length>=3&&!seen.has(k)&&ph.length<80){seen.add(k);ph.push(new SpeechRecognitionPhrase(w,3))}});r.phrases=ph}catch(e){noPhrases=true}}
 const fin=[];let inter="",done=false,last=0,lastFinal=0,timer=0,restarts=0;const t0=Date.now(),maxMs=o.maxMs||30000,quiet=o.quietMs||2000,fq=o.finalMs||Math.min(quiet,1000);
 const over=n=>!!text()&&((last&&n-last>quiet)||(lastFinal&&!inter&&n-lastFinal>fq));
 const text=()=>(fin.join(" ")+" "+inter).replace(/\s+/g," ").trim();
 // of several guesses take the one closest to what is expected (repeating a sentence); otherwise the recogniser's first
 const best=alts=>{if(!o.expect||alts.length<2)return alts[0].transcript;let bi=0,bs=-1;for(let a=0;a<alts.length;a++){const s=align(o.expect,alts[a].transcript).ratio+(a===0?.001:0);if(s>bs){bs=s;bi=a}}return alts[bi].transcript};
 const finish=err=>{if(done)return;done=true;clearInterval(timer);REC=null;try{r.onend=null;r.onresult=null;r.onerror=null;r.stop()}catch(e){}faceState("idle");res({text:text(),err:err||""})};
 r.onresult=e=>{inter="";for(let i=e.resultIndex;i<e.results.length;i++){const tr=best(e.results[i]);if(e.results[i].isFinal){fin.push(tr.trim());lastFinal=Date.now()}else inter+=tr}last=Date.now();if(o.onText)try{o.onText(text())}catch(x){}};
 r.onerror=e=>{const c=e.error;if(c==="phrases-not-supported"&&!noPhrases){noPhrases=true;return}
  if(c==="not-allowed"||c==="service-not-allowed"){srBlocked=true;finish("denied")}else if(c==="language-not-supported")finish("lang");else if(c==="audio-capture")finish("nomic")};
 // phones end the recognition after every short pause: keep listening until the learner has really been quiet (thinking pauses are normal)
 r.onend=()=>{if(done)return;if(inter){fin.push(inter.trim());inter=""}const n=Date.now();if(over(n))return finish();if(n-t0<maxMs&&restarts++<8){try{r.start()}catch(e){finish(text()?"":"nomic")}}else finish()};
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
function setLevel(p,lv){p.level=lv;p.unit=0;p.dial=0;p.rec=[];p.est=[];p.next=null;p.lv0=false}
// how the learner copes in a conversation, turn by turn
function copeNote(k){const c=k.cope.slice(-3);if(c.length<2)return"";const hard=c.filter(x=>x==="hard").length,easy=c.filter(x=>x==="easy").length;
 if(hard>=2)return"ADAPT NOW: the learner is struggling. Use very short, simple sentences, speak about concrete things, and ask yes/no or either-or questions.";
 if(easy>=2)return"ADAPT NOW: the learner copes easily. Raise the level a little: ask open questions, ask for reasons and details, use slightly richer language.";return""}

/* ================= Claude ================= */
const hasKey=()=>{try{return !STANDALONE||!!plKey()}catch(e){return true}};
async function ask(prompt,o){if(typeof sample==="undefined"||!sample)throw Object.assign(new Error("no claude"),{code:"no_key"});return sample.json(prompt,o||{})}
const LVRULE={A1:"present tense, only the most common 500 words, sentences of 4–7 words, concrete everyday things, speak like to a beginner",A2:"simple past and future allowed, about 1000 common words, sentences up to 10 words",B1:"natural everyday language with some subordinate clauses, common idioms made clear by context",B2:"natural, nuanced language with idiomatic expressions and varied structures"};
const WLEN={A1:[8,"2–3 short sentences"],A2:[20,"4–5 sentences"],B1:[45,"a short paragraph of about 60 words"],B2:[80,"a structured text of about 110 words"]};
const who=p=>`${p.name}, ${p.kid?"a child of about 11–13 in Switzerland":"an adult"}; native language ${LNEN[p.from]}; learning ${VARN[p.to][va(p)]}; CEFR level ${p.level}${p.lv0&&p.level==="A1"?" (complete beginner)":""}${p.why?"; learns for: "+p.why:""}${p.interests?"; interests: "+p.interests:""}`;
const state=p=>{const sk=SK.map(k=>skillV(p,k)===null?"":SKEN[k]+" "+Math.round(skillV(p,k)*100)+"%").filter(Boolean).join(", "),w=weakest(p);
 return `ADAPTATION: ${DIAL[String(p.dial)]}${sk?` Success so far: ${sk}.`:""}${w?` Weakest area: ${SKEN[w]} – give it extra, well-supported practice in this lesson.`:""}`};
const EXTYPES=(ui,tg)=>`{"type":"mc","q":"<${tg} sentence with ___>","opts":["","",""],"a":<index of the only correct option>,"why":"<${ui}, one sentence>"}
{"type":"gap","q":"<${tg} sentence with ___>","a":["<answer>","<other accepted answer, if any>"],"hint":"<${ui}: the base form or the meaning of the missing word>","why":"<${ui}, one sentence>"}
{"type":"order","a":"<correct ${tg} sentence of 4–8 words>","n":"<${ui} meaning>"}
{"type":"fix","q":"<${tg} sentence with exactly ONE typical learner error in the lesson's grammar>","a":["<the corrected sentence>"],"why":"<${ui}: what was wrong>"}
{"type":"translate","n":"<${ui} sentence>","a":["<${tg} model answer>","<alternative>"],"why":"<${ui}: the point to watch>"}
Rules: in "mc" exactly one option is correct and its position varies; in "gap" the blank is written ___ and only the given answers fit; in "fix" every word except the error stays the same.`;
function lessonPrompt(p){const ui=LNEN[p.from],tg=LNEN[p.to],vn=VARN[p.to][va(p)],lv=p.level,u=p.unit,nEx=p.mins<=5?5:p.mins<=10?7:p.mins<=15?9:11;
 const known=(p.srs||[]).slice(-40).map(x=>x.t).join("; "),weak=(p.errs||[]).slice(-6).map(x=>x.better+(x.why?" ("+x.why+")":"")).join(" | "),times=((p.units||{})[lv+":"+u]||{}).n||0;
 return `You are an expert ${tg} teacher writing one lesson for a self-study app in which a tutor speaks with the learner. The lesson trains all skills: listening, vocabulary, grammar, writing and speaking.
LEARNER: ${who(p)}.
UNIT ${u+1} of 8 at ${lv}: "${UNITS[lv][u][3]}". Grammar focus of this unit: ${GRAM[p.to][lv][u]}. Take the ONE structure from it that is most useful for the unit's goal as this lesson's grammar point.${times?` The learner has done this unit ${times} time(s) before without reaching the goal: use a NEW situation, new sentences and new exercises on the same goal, and explain the grammar from a different angle.`:""}
${state(p)}
${known?`Words already met (reuse some naturally, do not present them as new): ${known}.`:""}
${weak?`Earlier mistakes to recycle gently inside the exercises: ${weak}.`:""}
PRINCIPLES: understandable input slightly above the learner's level; high-frequency words; every dialogue line must be reusable in real life; exactly one grammar point, explained briefly and concretely with a clear pattern, contrasted with ${ui} where that helps; the exercises practise what the dialogue and the grammar introduced, going from recognising to producing; all ${tg} must be correct, natural ${vn} at ${lv}: ${LVRULE[lv]}. ${p.kid?"Topics, names and humour a 12-year-old enjoys; nothing about romance, alcohol, violence or frightening things.":"Adult everyday, travel and work situations."}
Explanations, translations, questions about the text, hints and reasons are written in ${ui}. The material to learn is written in ${tg}.
Return JSON in exactly this shape (no markdown, no comments):
{"title":"<lesson title in ${ui}>","goal":"<one can-do phrase in ${ui} that completes the sentence 'After this lesson you can …'>",
"dialogue":{"scene":"<one sentence in ${ui}: who is talking, where>","lines":[{"who":"<first name>","t":"<${tg}>","n":"<${ui}>"}]},
"check":[{"q":"<question about the dialogue, in ${ui}>","opts":["<${ui}>","<${ui}>","<${ui}>"],"a":0}],
"vocab":[{"t":"<${tg} word or chunk; nouns with their article>","n":"<${ui}>","ex":"<short ${tg} example sentence>"}],
"grammar":{"title":"<${ui}>","explain":"<2–4 short sentences in ${ui}>","pattern":[["<${ui} label or ${tg} form>","<${tg} form>"]],"examples":[{"t":"<${tg}>","n":"<${ui}>"}],"tip":"<one memory hook in ${ui}>"},
"exercises":[<the exercise objects described below>],
"write":{"task":"<${ui}: a small real-life writing task that uses this lesson's language, e.g. a message, a note, a short description>","model":"<a good ${tg} answer: ${WLEN[lv][1]}>"},
"shadow":[{"t":"<${tg} sentence from the lesson, 4–9 words>","n":"<${ui}>"}],
"roleplay":{"scene":"<${ui}: the situation, who the learner is, who the tutor plays>","goals":["<${ui}>","<${ui}>","<${ui}>"],"phrases":[{"t":"<${tg}>","n":"<${ui}>"}],"opener":"<the tutor's first line in ${tg}; it ends with a question>"}}
Sizes: dialogue 6–8 short turns between two speakers; check 2 questions with exactly one correct option whose position varies; vocab 6–10 items as the adaptation note says (default 8); grammar "pattern" is a small table of 3–6 rows with 2 columns that shows the forms at a glance; grammar 3 examples; shadow 3 sentences; roleplay 3 goals and 4 phrases; exercises exactly ${nEx}, ordered from easy to hard, at least ${Math.max(3,Math.round(nEx*.6))} of them on the grammar point, using these types (each type at least once):
${EXTYPES(ui,tg)}`}
function fixEx(list){const S_=x=>typeof x==="string"?x.trim():"",A=x=>Array.isArray(x)?x:[],out=[];
 for(const x of A(list)){const ty=S_(x&&x.type);
  if(ty==="mc"){const opts=A(x.opts).map(S_).filter(Boolean),a=+x.a|0;if(S_(x.q)&&opts.length>=2&&a>=0&&a<opts.length&&new Set(opts.map(norm)).size===opts.length)out.push({type:"mc",q:S_(x.q),opts,a,why:S_(x.why),lv:S_(x.lv)})}
  else if(ty==="gap"){const a=A(x.a).map(S_).filter(Boolean);if(S_(x.q).includes("___")&&a.length)out.push({type:"gap",q:S_(x.q).replace(/_{3,}/g,"___"),a,hint:S_(x.hint),why:S_(x.why)})}
  else if(ty==="order"){const a=S_(x.a),w=a.replace(/[.!?…]+$/,"").split(/\s+/).filter(Boolean);if(w.length>=3&&w.length<=10)out.push({type:"order",a,n:S_(x.n),w})}
  else if(ty==="fix"){const a=A(x.a).map(S_).filter(Boolean);if(S_(x.q)&&a.length&&!a.some(y=>norm(y)===norm(x.q)))out.push({type:"fix",q:S_(x.q),a,why:S_(x.why)})}
  else if(ty==="translate"){const a=A(x.a).map(S_).filter(Boolean);if(S_(x.n)&&a.length)out.push({type:"translate",n:S_(x.n),a,why:S_(x.why)})}}
 return out}
function fixLesson(j){if(!j||typeof j!=="object")return null;const S_=x=>typeof x==="string"?x.trim():"",A=x=>Array.isArray(x)?x:[];
 const d=j.dialogue||{},g=j.grammar||{},rp=j.roleplay||{},w=j.write||{},L={title:S_(j.title),goal:S_(j.goal),dialogue:{scene:S_(d.scene),lines:A(d.lines).map(x=>({who:S_(x.who),t:S_(x.t),n:S_(x.n)})).filter(x=>x.t)},
  check:A(j.check).map(x=>({type:"mc",q:S_(x.q),opts:A(x.opts).map(S_).filter(Boolean),a:+x.a|0})).filter(x=>x.q&&x.opts.length>=2&&x.a>=0&&x.a<x.opts.length),
  vocab:A(j.vocab).map(x=>({t:S_(x.t),n:S_(x.n),ex:S_(x.ex)})).filter(x=>x.t&&x.n),
  grammar:{title:S_(g.title),explain:S_(g.explain),pattern:A(g.pattern).map(r=>A(r).map(S_).slice(0,3)).filter(r=>r.length>=2&&r[0]).slice(0,7),examples:A(g.examples).map(x=>({t:S_(x.t),n:S_(x.n)})).filter(x=>x.t),tip:S_(g.tip)},
  exercises:fixEx(j.exercises),write:{task:S_(w.task),model:S_(w.model)},shadow:A(j.shadow).map(x=>({t:S_(x.t),n:S_(x.n)})).filter(x=>x.t).slice(0,4),
  roleplay:{scene:S_(rp.scene),goals:A(rp.goals).map(S_).filter(Boolean),phrases:A(rp.phrases).map(x=>({t:S_(x.t),n:S_(x.n)})).filter(x=>x.t),opener:S_(rp.opener)}};
 return L.dialogue.lines.length>=3&&L.exercises.length>=3&&L.vocab.length>=3?L:null}
// one lesson is always being prepared ahead; the same request is never sent twice
function prepare(p){const key=lessonKey(p)+":"+p.dial;if(p.next&&p.next.key===key&&p.next.les)return Promise.resolve(p.next.les);if(TU.gen[p.id]&&TU.gen[p.id].key===key)return TU.gen[p.id].pr;
 const pr=(async()=>{let last;for(let i=0;i<2;i++){try{const L=fixLesson(await ask(lessonPrompt(p),{maxTokens:8000}));if(L){p.next={key,les:L,at:Date.now()};keep();return L}last=Object.assign(new Error("bad lesson"),{code:"invalid_json"})}catch(e){last=e;if(e&&(e.code==="no_key"||e.code==="bad_key"))break}}throw last})();
 TU.gen[p.id]={key,pr};pr.then(()=>{},()=>{}).then(()=>{if(TU.gen[p.id]&&TU.gen[p.id].pr===pr)delete TU.gen[p.id]});return pr}
/* ---- placement: twelve graded questions, three per level; the first level that is not yet secure is where the course starts ---- */
function placePrompt(p){const ui=LNEN[p.from],tg=LNEN[p.to],vn=VARN[p.to][va(p)];
 return `Write a short placement test for a learner of ${vn} whose native language is ${ui}${p.kid?" (a child of about 12: child-friendly content)":""}. 12 multiple-choice items: exactly 3 for each CEFR level A1, A2, B1, B2, in this order. Each item is one ${tg} sentence with a gap ___ and 4 options in ${tg}; exactly one option is correct, and its position varies. Within a level, test two typical grammar structures and one typical word or expression of that level; distractors are typical learner errors. A learner at a lower level must not be able to guess the answer from the sentence.
Return JSON only: {"items":[{"lv":"A1","q":"<${tg} sentence with ___>","opts":["","","",""],"a":0}]}`}
function fixPlace(j){const it=fixEx((j&&j.items||[]).map(x=>Object.assign({},x,{type:"mc"}))).filter(x=>LEVELS.includes(x.lv)&&x.q.includes("___"));const by={};it.forEach(x=>(by[x.lv]=by[x.lv]||[]).push(x));return LEVELS.every(l=>(by[l]||[]).length>=2)?by:null}
/* ---- writing: a short text, corrected and explained ---- */
function writePrompt(p,task,text){const ui=LNEN[p.from],tg=LNEN[p.to],vn=VARN[p.to][va(p)];
 return `You are Lena, a kind and exact ${tg} teacher. Correct this short text by ${who(p)}.
TASK (given in ${ui}): ${task}
THE LEARNER WROTE: """${text}"""
Correct into natural ${vn}, changing as little as possible and keeping the learner's ideas and level. List every real error (spelling including accents and capital letters, grammar, word order, word choice); do not list matters of taste. Explanations in ${ui}, short and concrete, naming the rule. Praise something specific the learner did well (effort, a good structure, a good word), never talent.
Return JSON only: {"corrected":"<the whole corrected text>","fixes":[{"orig":"<the exact wrong word(s) as written by the learner>","better":"<the correct form>","type":"sp|gr|wo|vo","why":"<${ui}, at most 16 words>"}],"strong":"<${ui}: one specific thing done well>","tip":"<${ui}: the one thing to practise next>","score":{"content":0-3,"grammar":0-3,"vocab":0-3,"spelling":0-3},"cefr":"<A1|A2|B1|B2: the writing level shown>","ontask":true|false}
"type": sp = spelling, gr = grammar, wo = word order, vo = word choice. At most 8 fixes, the most useful first. If the text is not in ${tg} or not about the task, set "ontask" to false and explain kindly in "tip".`}
/* ---- grammar practice on one rule the learner has met ---- */
function drillPrompt(p,g){const ui=LNEN[p.from],tg=LNEN[p.to],vn=VARN[p.to][va(p)],weak=(p.errs||[]).slice(-5).map(x=>x.better).join(" | ");
 return `You are an expert ${tg} teacher. Write 8 fresh grammar exercises for ${who(p)}.
GRAMMAR POINT: ${g.title} – ${g.explain}${g.rule?" ("+g.rule+")":""}
${state(p)}${weak?`\nEarlier mistakes of this learner (recycle where they fit): ${weak}.`:""}
All ${tg} is correct, natural ${vn} at ${p.level}: ${LVRULE[p.level]}. New sentences from everyday life${p.kid?" of a 12-year-old":""}; ordered from easy to hard; reasons and hints in ${ui}. Use these types, each at least once:
${EXTYPES(ui,tg)}
Return JSON only: {"exercises":[ ... 8 items ... ]}`}

/* ---- conversation ---- */
function turnPrompt(p,k){const ui=LNEN[p.from],tg=LNEN[p.to],vn=VARN[p.to][va(p)],lv=p.level;
 const hist=k.hist.map(h=>(h.who==="t"?"Lena: ":p.name+": ")+h.text).join("\n")||"(nothing yet – you start)";
 return `You are Lena, a warm, patient ${tg} tutor in a spoken conversation with ${who(p)}.
${k.mode==="role"?`ROLE-PLAY: ${k.scene}\nWhat the learner should manage: ${k.goals.join("; ")}.${k.phrases.length?"\nPhrases from today's lesson: "+k.phrases.map(x=>x.t).join(" | "):""}`:`FREE CONVERSATION about: ${k.topic}. Be curious about the learner's own life and opinions.`}
HOW YOU SPEAK: only ${vn}; at ${lv}: ${LVRULE[lv]}. One or two short sentences, then exactly one question or prompt that keeps the learner talking. React to the content of what the learner said first (you are a person, not a marking machine). ${k.mode==="role"?"Stay in your role.":""}
${copeNote(k)}
CORRECTING: the learner's messages come from speech recognition, so ignore punctuation, capital letters and obvious recognition slips. If the last message contains an error that matters at ${lv}, give at most ONE correction in "fix" (the most useful one) and use the correct form naturally in your reply. If it was fine or only slightly unusual, "fix" is null. If the learner is stuck, silent, or answers in ${ui}, ask an easier question.
After ${k.max} learner turns, or when the goals are reached, close the conversation warmly in ${tg} (no further question) and set "done" to true.
CONVERSATION SO FAR:
${hist}
Return JSON only: {"reply":"<${tg}>","tr":"<${ui} translation of reply>","fix":null or {"better":"<the learner's last sentence in correct ${tg}>","why":"<${ui}, at most 14 words>"},"hint":"<what the learner could answer next: one ${tg} sentence of 3–8 words at ${lv}>","cope":"<how the learner coped in the last message: hard|ok|easy>","done":false}`}
function feedbackPrompt(p,k){const ui=LNEN[p.from],tg=LNEN[p.to];
 return `You are Lena, a ${tg} tutor. Give ${who(p)} feedback on this conversation. Be specific and kind; praise effort, strategies and concrete things said, never talent.
CONVERSATION:\n${k.hist.map(h=>(h.who==="t"?"Lena: ":p.name+": ")+h.text).join("\n")}
Return JSON only: {"msg":"<one warm sentence in ${ui}>","strong":["<${ui}: a concrete thing that went well>","<${ui}>"],"focus":[{"said":"<what the learner said>","better":"<correct ${tg}>","why":"<${ui}, short>"}],"phrases":[{"t":"<useful ${tg} phrase for next time>","n":"<${ui}>"}],"cefr":"<A1|A2|B1|B2: the speaking level shown>"}
At most 2 items in "focus" (only real errors; empty list if none) and at most 3 in "phrases".`}
function judgePrompt(p,x,ans){const ui=LNEN[p.from],tg=LNEN[p.to];
 return `A learner of ${tg} (level ${p.level}, native ${ui}) was asked to say in ${tg}: "${x.n}". Model answers: ${x.a.map(a=>'"'+a+'"').join(" / ")}. The learner answered: "${ans}" (ignore punctuation and a missing capital letter at the start).
Is the learner's answer correct ${tg} with the same meaning? Other correct wordings count as correct; spelling mistakes do not. Return JSON only: {"ok":true|false,"better":"<the best correct version closest to the learner's attempt>","why":"<${ui}, one short sentence: what to change, or empty if ok>"}`}

/* ================= spaced repetition of the words (Leitner boxes: 1, 2, 4, 8, 16, 35 days) ================= */
const BOX=[0,1,2,4,8,16,35];
function srsAdd(p,items){const have=new Set((p.srs||[]).map(x=>norm(x.t)));for(const v of items){if(!v.t||!v.n||have.has(norm(v.t)))continue;p.srs.push({t:v.t,n:v.n,ex:v.ex||"",box:1,due:Date.now()+DAY*.8});have.add(norm(v.t))}if(p.srs.length>400)p.srs=p.srs.slice(-400)}
const srsDue=p=>(p.srs||[]).filter(x=>x.due<=Date.now()).sort((a,b)=>a.due-b.due);
function srsMark(x,ok){x.box=ok?Math.min(BOX.length-1,(x.box||1)+1):1;x.due=Date.now()+(ok?BOX[x.box]*DAY:6e5)}
function errAdd(p,list){for(const e of list){if(!e||!e.better)continue;p.errs.push({better:String(e.better).slice(0,160),why:String(e.why||"").slice(0,120)})}if(p.errs.length>24)p.errs=p.errs.slice(-24)}
// points for the savings goal: only for a child's profile, with a daily ceiling
function reward(p,pts){if(!p.kid||!(pts>0))return 0;const k=dayKey();if(p.day.k!==k)p.day={k,pts:0};const n=Math.max(0,Math.min(pts,120-p.day.pts));if(!n)return 0;p.day.pts+=n;try{S.coins+=n;save();if(typeof renderHud==="function")renderHud()}catch(e){}return n}

window.__TU_CORE={TU,store,keep,P,t,lvI,va,unitTitle,lessonKey,touchStreak,mk,esc,uid,pick,shuf,sleep,dayKey,DAY,BASE,norm,words,same,matchAny,align,fold,
 faceLoad,faceState,getFace:()=>FACE,viewOn,say,sayLine,line,stopSay,setSub,warm,warmLines,flow,prep,speed,liveOK,codeOf,listen,stopListen,micOK,micDenied:()=>srBlocked,hasKey,ask,prepare,
 placePrompt,fixPlace,writePrompt,drillPrompt,fixEx,turnPrompt,feedbackPrompt,judgePrompt,WLEN,SK,skillAdd,skillV,afterLesson,setLevel,srsAdd,srsDue,srsMark,errAdd,reward,$};
})();
(function(){
"use strict";
if(window.TUTOR)return;
const C=window.__TU_CORE,D=window.__TU_DATA;
const {TU,store,keep,P,t,va,unitTitle,mk,esc,pick,shuf,sleep,BASE,norm,words,matchAny,align,fold,faceLoad,getFace,say,sayLine,stopSay,setSub,warm,codeOf,listen,stopListen,micOK,micDenied,hasKey,ask,prepare,placePrompt,fixPlace,judgePrompt,SK,skillV,setLevel,srsDue,srsMark,$}=C;
const {LANGS,LN,VARIANTS,LEVELS,UI,UNITS,KEYS,SAY}=D;
const body=()=>$("tuBody");
const h=html=>{const b=body();b.innerHTML=html;try{const m=document.querySelector("main");if(m)m.scrollTop=0;window.scrollTo(0,0)}catch(e){}};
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
 cards:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="6" width="12" height="14" rx="2"/><path d="M8 3h10a2 2 0 0 1 2 2v12"/></svg>'};

/* ================= frame: Lena on top, the work below ================= */
function shell(){if($("tuStage"))return;$("tuView").innerHTML=`<div class="tu" id="tuRoot"><div class="tu-top"><button class="tu-ic" id="tuBack" aria-label="Zurück">${IC.back}</button><div class="tu-ttl" id="tuTtl"></div><button class="tu-ic" id="tuPause" hidden>${IC.pause}</button><button class="tu-ic tu-spd" id="tuSpd" hidden></button><button class="tu-ic" id="tuSnd" hidden></button></div>
 <div class="tu-stage" id="tuStage" data-state="idle"><img class="tu-still" src="${BASE}lena.jpg" alt="" onerror="this.remove()"><canvas id="tuCanvas"></canvas><div class="tu-dot" aria-hidden="true"><i></i><i></i><i></i></div><div class="tu-vload" id="tuVload" hidden></div><div class="tu-sub" id="tuSub" hidden></div></div>
 <div class="tu-prog" id="tuProg" hidden></div><div class="tu-body" id="tuBody"></div></div>`;
 $("tuBack").onclick=back;$("tuPause").onclick=()=>window.__TU_MODES.pause();
 $("tuSnd").onclick=()=>{const p=P();if(!p)return;p.mute=!p.mute;if(p.mute)stopSay();keep();bar()};
 $("tuSpd").onclick=()=>{const p=P();if(!p)return;p.slow=p.slow===false;keep();bar()};
 // while the learner types, Lena makes room for the keyboard
 const r=$("tuRoot");r.addEventListener("focusin",e=>{if(e.target.matches("input[type=text],input:not([type]),textarea"))r.classList.add("typing")});r.addEventListener("focusout",()=>setTimeout(()=>{if(!r.contains(document.activeElement)||!document.activeElement.matches("input,textarea"))r.classList.remove("typing")},120));
 faceLoad()}
function bar(title){const p=P();if(title!==undefined)TU.title=title;$("tuTtl").textContent=TU.title||"";const s=$("tuSnd"),v=$("tuSpd"),pz=$("tuPause");s.hidden=v.hidden=!p;pz.hidden=!(p&&TU.les&&TU.screen==="lesson");if(!p)return;pz.title=t("pauseB");
 s.innerHTML=p.mute?IC.mute:IC.snd;s.classList.toggle("off",!!p.mute);s.title=p.mute?t("unmute"):t("mute");v.textContent=p.slow===false?"1×":"½×";v.title=t("speed")+": "+(p.slow===false?t("normal"):t("slow"))}
function prog(steps,i){const el=$("tuProg");if(!steps){el.hidden=true;return}el.hidden=false;el.innerHTML=steps.map((s,k)=>`<i class="${k<i?"done":k===i?"on":""}"></i>`).join("")}
function go(screen,arg){stopSay();stopListen();TU.screen=screen;$("tuRoot").dataset.screen=screen;if(screen!=="lesson")prog(null);setSub("");({who:vWho,setup:vSetup,place:vPlace,home:vHome})[screen](arg)}
function back(){const s=TU.screen;if(s==="who"){stopSay();try{showView("spielen")}catch(e){}return}
 if(s==="setup"){if(TU.edit&&TU.edit._from==="home")return go("home");if(store().profiles.some(p=>p.setup))return go("who");stopSay();try{showView("spielen")}catch(e){}return}if(s==="home")return go("who");
 if(s==="lesson"&&TU.les)return window.__TU_MODES.stopLesson();
 TU.talk=null;go(P()&&P().setup?"home":"who")}

/* ================= who is learning ================= */
const hue=s=>{let x=0;for(const c of String(s))x=(x*31+c.charCodeAt(0))%360;return x};
// the person who is signed in to the app (family profile): the courses here are this person's languages
const me=()=>{let c=null;try{c=typeof FAM!=="undefined"&&FAM.cur?FAM.cur():null}catch(e){}return{name:(c&&c.name)||(S.name&&S.name!=="Spieler"?S.name:""),kid:!(c&&c.role==="eltern"),known:!!(c&&c.name)}};
function newCourse(from){const m=me(),st=store(),old=st.profiles.find(p=>p.setup);TU.edit=Object.assign(mk(m.name,m.kid),{_new:true,_from:from||"",from:old?old.from:"de"});if(old&&TU.edit.to===TU.edit.from)TU.edit.to=LANGS.find(l=>l!==TU.edit.from);go("setup")}
function vWho(){TU.P=null;TU.edit=null;const st=store(),m=me(),ready=st.profiles.filter(p=>p.setup),lang=(ready[0]||{}).from||"de",L=UI[lang];bar(L.tutor);
 // nothing chosen yet: straight to choosing the first language
 if(!ready.length){const b=st.profiles[0];if(b){TU.edit=Object.assign({},b,{_id:b.id,_new:true,name:b.name||m.name,kid:m.known?m.kid:b.kid});return go("setup")}return newCourse()}
 h(`<div><h1 class="tu-h1">${esc(L.who)}</h1><p class="muted">${esc(L.whoSub)}</p></div>
 <div class="tu-who">${ready.map(p=>`<button class="card tu-p" data-id="${p.id}"><span class="tu-av" style="background:hsl(${hue(p.to+p.from)} 55% 46%)">${esc(p.to.toUpperCase())}</span><span class="tu-pn"><b>${esc(cap(LN[p.from][p.to]))}</b><small>${m.name&&p.name&&p.name.toLowerCase()!==m.name.toLowerCase()?esc(p.name)+" · ":""}${esc(UI[p.from].level)} ${p.level} · ${p.lessons||0} ${esc(UI[p.from].lessons)}${p.streak>1?` · ${p.streak} ${esc(UI[p.from].streak)}`:""}${p.next&&p.next.pos?` · ${esc(UI[p.from].contLesson)}`:""}</small></span></button>`).join("")}
 <button class="card tu-p tu-add" id="tuAdd"><span class="tu-av">+</span><span class="tu-pn"><b>${esc(L.addP)}</b></span></button></div>`);
 body().querySelectorAll(".tu-p[data-id]").forEach(b=>b.onclick=()=>pickP(st.profiles.find(x=>x.id===b.dataset.id)));
 $("tuAdd").onclick=()=>newCourse();
 if(!TU.hello){TU.hello=1;setTimeout(()=>{if(TU.screen==="who"&&!P())say((m.name?SAY[lang].greet.replace("{n}",m.name)+" ":"")+L.who,lang)},600)}}
function pickP(p){TU.P=p;store().cur=p.id;TU.support=false;keep();go("home");try{C.warmLines()}catch(e){}}

/* ================= profile ================= */
function vSetup(){const e=TU.edit,L=UI[e.from],locked=!e._new&&e.lessons>0;bar(e._new?L.setupT:L.edit);
 const chips=(k,opts,cur,dis)=>`<div class="tu-chips" data-k="${k}">${opts.map(([v,l])=>`<button class="tu-chip${String(v)===String(cur)?" on":""}" data-v="${esc(v)}"${dis?" disabled":""}>${esc(l)}</button>`).join("")}</div>`;
 const lvSel=e._lv!==undefined?e._lv:(e.lv0&&e.level==="A1"?0:LEVELS.indexOf(e.level)+1),vs=VARIANTS[e.to];
 const who=me();if(!e.name&&who.name)e.name=who.name;
 h(`<div class="card tu-form"><label class="f"${who.known?" hidden":""}>${esc(L.name)} <input id="tuName" value="${esc(e.name)}" maxlength="24" autocomplete="off"></label>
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
 say(fill(UI[p.from].welcome1,{})+" "+UI[p.from].welcome2,p.from);
 $("tuNo").onclick=()=>{p.placed=true;keep();go("home")};
 $("tuGo").onclick=async()=>{stopSay();wait(t("placePrep"));let by=null;try{by=fixPlace(await ask(placePrompt(p),{maxTokens:3000}))}catch(e){}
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
 h(`<div class="card tu-today"><p class="eyebrow">${esc(t("today"))} · ${esc(fill(t("lessonOf"),{a:u+1,b:8}))} · ${p.level}</p><h2 class="tu-h2">${esc(title)}</h2>
  <div class="tu-path">${UNITS[p.level].map((x,i)=>`<i class="${i<p.unit?"done":i===u?"on":""}"></i>`).join("")}</div>
  <p class="muted tu-s">${esc(t("allSkills"))} ${esc(fill(t("minLeft"),{n:p.mins}))}</p>
  <div id="tuLs"></div></div>
 <div class="tu-modes"><button class="card tu-m" id="tuMS">${IC.talk}<b>${esc(t("mSpeak"))}</b></button><button class="card tu-m" id="tuMW">${IC.write}<b>${esc(t("mWrite"))}</b></button><button class="card tu-m" id="tuMG">${IC.gram}<b>${esc(t("mGram"))}</b></button><button class="card tu-m" id="tuMV">${IC.cards}<b>${esc(t("mWords"))}</b>${due?`<span class="tu-badge">${due}</span>`:""}</button></div>
 <div class="card tu-skills"><p class="eyebrow">${esc(t("profile"))}</p><div class="tu-lvrow">${LEVELS.map((l,i)=>`<span class="${i<li?"done":i===li?"on":""}">${l}</span>`).join("")}</div>
  ${SK.map((k,i)=>{const v=skillV(p,k);return`<div class="tu-sk"><span>${esc(t("skN")[i])}</span><div class="tu-bar"><i style="width:${v===null?0:Math.round(v*100)}%"></i></div><small>${v===null?esc(t("open")):Math.round(v*100)+" %"}</small></div>`}).join("")}
  <p class="muted tu-s">${p.lessons} ${esc(t("lessons"))} · ${p.srs.length} ${esc(t("words"))}${p.streak>1?` · ${p.streak} ${esc(t("streak"))}`:""}</p></div>
 <div class="row tu-links"><button class="btn small ghost" id="tuSw">${esc(t("switchP"))}</button><button class="btn small ghost" id="tuEd">${esc(t("edit"))}</button></div>`);
 $("tuSw").onclick=()=>go("who");$("tuEd").onclick=()=>{TU.edit=Object.assign({},p,{_id:p.id,_from:"home"});go("setup")};
 const U=window.__TU_MODES;$("tuMS").onclick=()=>U.freeTalk();$("tuMW").onclick=()=>U.freeWrite();$("tuMG").onclick=()=>U.grammar();$("tuMV").onclick=()=>U.review();
 lessonBox();
 if(TU.greeted[p.id]!==C.dayKey()){TU.greeted[p.id]=C.dayKey();sayLine("greet")}}
// the lesson button: ready, being prepared, or what is missing
function lessonBox(){const p=P(),el=$("tuLs");if(!el||TU.screen!=="home")return;const U=window.__TU_MODES;
 if(!hasKey()){el.innerHTML=`<p class="tu-warn">${esc(t("needKey"))}</p>`;return}
 const ready=()=>{if(P()!==p||!$("tuLs")||TU.screen!=="home")return;const pos=p.next.pos;try{if(TU.warmed!==p.next.key){TU.warmed=p.next.key;U.warmLesson(p.next.les)}}catch(e){}$("tuLs").innerHTML=`<button class="btn primary tu-start" id="tuStart">${IC.play} ${esc(t(pos?"contLesson":"startLesson"))}</button>${pos?`<p class="muted tu-s tu-c">${esc(fill(t("stepOf"),{a:pos.i+1,b:pos.steps.length}))} · <button class="tu-link" id="tuRestart">${esc(t("restartL"))}</button></p>`:""}`;$("tuStart").onclick=()=>U.lesson(p.next.les,!!pos);const rs=$("tuRestart");if(rs)rs.onclick=()=>{delete p.next.pos;keep();U.lesson(p.next.les)}};
 if(p.next&&p.next.les&&p.next.key.startsWith(C.lessonKey(p)+":"))return ready();
 el.innerHTML=`<div class="tu-prep"><div class="tu-spin"></div><div><b>${esc(t("prep"))}</b><small>${esc(t("prepSub"))}</small></div></div>`;
 prepare(p).then(ready,e=>{if(P()!==p||!$("tuLs")||TU.screen!=="home")return;$("tuLs").innerHTML=`<p class="tu-warn">${esc(e&&(e.code==="no_key"||e.code==="bad_key")?t("needKey"):t("prepFail"))}</p><button class="btn" id="tuRetry">${esc(t("retry"))}</button>`;$("tuRetry").onclick=lessonBox})}

/* ================= exercises: one answer per task, checked at once, explained, and asked again later if it was wrong ================= */
const qHtml=q=>esc(q).replace(/_{3,}/g,'<span class="tu-gap"></span>');
function field(o){o=o||{};const p=P(),ks=(KEYS[p.to]||[]).filter(k=>!(p.to==="de"&&va(p)==="ch"&&k==="ß")),at=`id="tuIn" lang="${p.to}" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" placeholder="${esc(o.ph||t("typeHere"))}"`;
 return `<div class="tu-field">${o.area?`<textarea ${at} rows="${o.rows||4}">${esc(o.value||"")}</textarea>`:`<input type="text" ${at} value="${esc(o.value||"")}">`}${ks.length?`<div class="tu-keys">${ks.map(k=>`<button type="button" tabindex="-1">${k}</button>`).join("")}</div>`:""}</div>`}
function fieldWire(onEnter){const el=$("tuIn");if(!el)return el;body().querySelectorAll(".tu-keys button").forEach(b=>{b.onpointerdown=e=>e.preventDefault();b.onclick=()=>{const a=el.selectionStart??el.value.length,z=el.selectionEnd??a;el.value=el.value.slice(0,a)+b.textContent+el.value.slice(z);el.focus();try{el.setSelectionRange(a+1,a+1)}catch(e){}el.dispatchEvent(new Event("input"))}});
 if(onEnter&&el.tagName==="INPUT")el.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();onEnter()}};return el}
// the expected sentence with every word marked as heard/written or not
function marked(expected,hit){let k=0;return expected.split(/\s+/).map(tok=>{const n=words(tok).length;if(!n)return esc(tok);const ok=hit.slice(k,k+n).every(Boolean);k+=n;return`<span class="${ok?"w-ok":"w-no"}">${esc(tok)}</span>`}).join(" ")}
function runItems(items,o){o=o||{};const p=P(),skip=Math.min(items.length,o.skip||0),pre=o.pre||{},Q=items.slice(skip).map(x=>Object.assign({},x,{_try:0})),total=items.length,st={n:total,first:pre.first||0,by:JSON.parse(JSON.stringify(pre.by||{})),wrong:[],errs0:pre.errs||[]};let cur=null,streak=0,miss=0,idx=skip,live=true;
 const head=()=>`<div class="tu-count">${o.title?`<b>${esc(o.title)}</b>`:"<b></b>"}<span>${Math.min(idx,total)} / ${total}</span></div>`;
 const alive=()=>live&&body().contains(document.getElementById("tuItem"));
 function next(){stopSay();stopListen();if(!live)return;cur=Q.shift();if(!cur){live=false;setSub("");return o.onDone(st)}if(cur._try===0)idx++;setSub("");draw()}
 function result(ok,info){info=info||{};if(!alive())return;const first=cur._try===0;cur._try++;const k=cur.sk||o.sk||"grammar";
  if(first){const b=st.by[k]||(st.by[k]=[0,0]);b[1]++;if(ok){b[0]++;st.first++}else st.wrong.push(cur)}
  if(cur.srs)srsMark(cur.srs,ok&&first);
  if(first&&o.onItem)try{o.onItem(idx,st)}catch(e){}
  if(ok){streak++;miss=0;if(streak>=4)TU.support=false}else{streak=0;miss++;if(miss>=2&&!TU.support&&!o.silent){TU.support=true;info.sup=true}if(o.requeue!==false&&cur._try<2)Q.push(cur)}
  body().querySelectorAll("#tuItem input,#tuItem textarea,#tuItem button").forEach(e=>e.disabled=true);
  if(o.silent)return setTimeout(next,260);
  const F=getFace();if(F)F.react(ok?"praise":"oops");
  const fb=document.createElement("div");fb.className="tu-fb "+(ok?"ok":"no");
  fb.innerHTML=`<b>${esc(ok?pick(t("right")):t("almost"))}</b>${info.note?`<p>${esc(info.note)}</p>`:""}${info.html||""}${!ok&&info.sol?`<p>${esc(t("solution"))}: <strong lang="${p.to}">${esc(info.sol)}</strong></p>`:""}${cur.why?`<p class="tu-why">${esc(cur.why)}</p>`:""}${info.sup?`<p class="tu-why">${esc(t("supportOn"))}</p>`:""}<button class="btn primary" id="tuNext">${esc(t("next"))}</button>`;
  body().appendChild(fb);try{fb.scrollIntoView({block:"nearest",behavior:"smooth"})}catch(e){}$("tuNext").onclick=next;
  if(info.say&&!p.mute)say(info.say,p.to,{sub:false});else if(ok&&!p.mute&&Math.random()<.3)sayLine("good")}
 function draw(){const x=cur,ty=x.type,card=inner=>h(head()+`<div class="card tu-q" id="tuItem">${inner}</div>`);
  if(ty==="mc"){const ord=x._o||(x._o=shuf(x.opts.map((_,i)=>i)));
   card(`${x.head?`<p class="eyebrow">${esc(x.head)}</p>`:""}<p class="tu-qt"${x.native?"":` lang="${p.to}"`}>${qHtml(x.q)}</p><div class="tu-opts">${ord.map(i=>`<button class="opt" data-i="${i}">${esc(x.opts[i])}</button>`).join("")}${x.dk?`<button class="opt tu-dk" data-i="-1">${esc(t("dontKnow"))}</button>`:""}</div>`);
   body().querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const i=+b.dataset.i,ok=i===x.a;if(!o.silent)body().querySelectorAll(".opt").forEach(y=>{if(+y.dataset.i===x.a)y.classList.add("good");else if(y===b)y.classList.add("bad")});else b.classList.add("on");
    result(ok,{say:x.sayT!==undefined?x.sayT:(!x.native&&/_{3}/.test(x.q)?x.q.replace(/_{3,}/,x.opts[x.a]):"")})});if(x.auto&&!p.mute)say(x.auto,p.to,{sub:false});return}
  if(ty==="gap"){card(`<p class="tu-qt" lang="${p.to}">${qHtml(x.q)}</p>${x.hint?`<p class="tu-hintl" id="tuHl"${TU.support?"":" hidden"}>${esc(t("hint"))}: ${esc(x.hint)}</p>`:""}${field()}<div class="row">${x.hint&&!TU.support?`<button class="btn small ghost" id="tuHb">${esc(t("hint"))}</button>`:""}<button class="btn primary" id="tuCheck">${esc(t("check"))}</button></div>`);
   const chk=()=>{const v=$("tuIn").value.trim();if(!v)return $("tuIn").focus();const r=matchAny(v,x.a);result(!!r,{sol:x.a[0],note:r==="accent"?t("accNote")+": "+x.a[0]:"",say:x.q.replace(/_{3,}/,x.a[0])})};
   fieldWire(chk);$("tuCheck").onclick=chk;const hb=$("tuHb");if(hb)hb.onclick=()=>{$("tuHl").hidden=false;hb.remove()};return}
  if(ty==="order"){let pool=shuf(x.w.map((w,i)=>({w,i})));if(pool.map(y=>y.w).join(" ")===x.w.join(" "))pool.reverse();const sel=[];
   const paint=()=>{card(`<p class="eyebrow">${esc(t("tapWords"))}</p>${x.n?`<p class="muted">${esc(x.n)}</p>`:""}<div class="tu-line" lang="${p.to}">${sel.map((y,i)=>`<button class="tu-chip on" data-s="${i}">${esc(y.w)}</button>`).join("")||"&nbsp;"}</div><div class="tu-pool" lang="${p.to}">${pool.map((y,i)=>`<button class="tu-chip" data-p="${i}">${esc(y.w)}</button>`).join("")}</div><div class="row"><button class="btn primary" id="tuCheck"${pool.length?" disabled":""}>${esc(t("check"))}</button></div>`);
    body().querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{sel.push(pool.splice(+b.dataset.p,1)[0]);paint()});body().querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{pool.push(sel.splice(+b.dataset.s,1)[0]);paint()});
    $("tuCheck").onclick=()=>result(norm(sel.map(y=>y.w).join(" "))===norm(x.a),{sol:x.a,say:x.a})};paint();return}
  if(ty==="fix"){card(`<p class="eyebrow">${esc(t("fixT"))}</p><p class="tu-qt tu-wrong" lang="${p.to}">${esc(x.q)}</p>${field({value:x.q})}<div class="row"><button class="btn primary" id="tuCheck">${esc(t("check"))}</button></div>`);
   const chk=()=>{const v=$("tuIn").value.trim();if(!v)return;const r=matchAny(v,x.a);result(!!r,{sol:x.a[0],note:r==="accent"?t("accNote")+": "+x.a[0]:"",say:x.a[0]})};fieldWire(chk);$("tuCheck").onclick=chk;return}
  if(ty==="translate"){card(`<p class="eyebrow">${esc(x.head||t("translate")+" "+cap(LN[p.from][p.to]))}</p><p class="tu-qt">${esc(x.n)}</p>${field()}<p class="muted tu-s" id="tuSt"></p><div class="row">${micOK()?`<button class="tu-mic small" id="tuMicA" aria-label="${esc(t("say"))}">${IC.mic}</button>`:""}<button class="btn primary" id="tuCheck">${esc(t("check"))}</button></div>`);
   const el=fieldWire(()=>chk()),mb=$("tuMicA");let on=false;
   if(mb)mb.onclick=async()=>{if(on)return stopListen();on=true;mb.classList.add("on");$("tuSt").textContent=t("speakNow");const r=await listen({code:codeOf(p.to),phrases:x.a.flatMap(words),onText:s=>{el.value=s},quietMs:1800,maxMs:15000});on=false;if(!alive())return;mb.classList.remove("on");$("tuSt").textContent=r.err==="denied"?t("micDenied"):"";if(r.text)el.value=r.text};
   const chk=async()=>{const v=el.value.trim();if(!v)return el.focus();stopListen();const r=matchAny(v,x.a);if(r)return result(true,{note:r==="accent"?t("accNote")+": "+x.a[0]:"",say:x.a[0]});
    if(x.nojudge||!hasKey())return result(false,{sol:x.a[0],say:x.a[0]});$("tuCheck").disabled=true;$("tuSt").textContent=t("judgeWait");C.faceState("thinking");let j=null;try{j=await ask(judgePrompt(p,x,v),{modelTier:"quick",maxTokens:300})}catch(e){}C.faceState("idle");if(!alive())return;
    if(!j||typeof j.ok!=="boolean")return result(align(x.a[0],v).ratio>=.9&&words(v).length<=words(x.a[0]).length+1,{sol:x.a[0],say:x.a[0]});$("tuSt").textContent="";
    result(j.ok,{sol:j.better||x.a[0],note:j.ok?"":(j.why||""),say:j.ok?v:(j.better||x.a[0])})};$("tuCheck").onclick=chk;return}
  if(ty==="dict"){let left=3;card(`<p class="eyebrow">${esc(t("dictT"))}</p><div class="row"><button class="btn" id="tuPl">${IC.play} ${esc(t("play"))}</button><small class="muted" id="tuLeft"></small></div>${field()}<div class="row"><button class="btn primary" id="tuCheck">${esc(t("check"))}</button></div>`);
   const play=()=>{if(left<=0)return;left--;$("tuLeft").textContent=left?fill(t("dictLeft"),{n:left}):"";if(!left)$("tuPl").disabled=true;say(x.t,p.to,{sub:false})};$("tuPl").onclick=play;
   const chk=()=>{const v=$("tuIn").value.trim();if(!v)return $("tuIn").focus();const A=align(x.t,v),extra=words(v).length-words(x.t).length,ok=A.ratio===1&&extra<=0,acc=ok&&fold(norm(v))===fold(norm(x.t))&&norm(v)!==norm(x.t);
    result(ok,{html:`<p class="tu-cmp" lang="${p.to}">${marked(x.t,A.hit)}</p>`,note:acc?t("accNote"):"",say:x.t})};fieldWire(chk);$("tuCheck").onclick=chk;setTimeout(()=>{if(alive()&&left===3)play()},350);return}
  next()}
 next();return{stop:()=>{live=false}}}

window.__TU_UI={shell,bar,prog,go,back,h,body,wait,runItems,field,fieldWire,marked,qHtml,fill,cap,IC,lessonBox};
})();
(function(){
"use strict";
if(window.TUTOR)return;
const C=window.__TU_CORE,D=window.__TU_DATA,U=window.__TU_UI;
const {TU,store,keep,P,t,va,unitTitle,touchStreak,esc,pick,shuf,sleep,norm,words,align,faceLoad,faceState,getFace,say,sayLine,stopSay,setSub,warm,codeOf,listen,stopListen,micOK,hasKey,ask,prepare,writePrompt,drillPrompt,fixEx,turnPrompt,feedbackPrompt,WLEN,skillAdd,afterLesson,setLevel,srsAdd,srsDue,errAdd,reward,$}=C;
const {LN,LEVELS,UNITS,GRAM}=D,{shell,bar,prog,go,h,body,wait,runItems,field,fieldWire,marked,fill,cap,IC}=U;
const lvI=()=>Math.max(0,LEVELS.indexOf(P().level));
const count=(title,right)=>`<div class="tu-count"><b>${esc(title)}</b><span>${right||""}</span></div>`;
const tl=()=>` lang="${P().to}"`;

/* ================= a lesson: listen → understand → words → grammar → practise → write → repeat aloud → speak ================= */
// everything Lena will say in a lesson is computed ahead, in the order it is needed (it starts while the learner is still on the overview)
function warmLesson(L){const p=P();if(!p||!L)return;warm([t("goal")+" "+L.goal],p.from,1.3);warm(L.dialogue.lines.map(x=>x.t),p.to,1.2);warm([(L.grammar.title?L.grammar.title+". ":"")+L.grammar.explain],p.from,1);warm(L.grammar.examples.map(x=>x.t),p.to,1);warm(L.shadow.map(x=>x.t),p.to,.9);warm([L.roleplay.opener],p.to,.9);warm(L.vocab.map(x=>x.t),p.to,.8)}
const errOf=x=>({better:x.type==="mc"||x.type==="gap"?x.q.replace(/_{3,}/,x.type==="mc"?x.opts[x.a]:x.a[0]):Array.isArray(x.a)?x.a[0]:x.a,why:x.why||""}),errKeep=x=>x.type!=="dict"&&!x.native&&!x.srs;
function lesson(L,resume){const p=P();stopSay();TU.screen="lesson";$("tuRoot").dataset.screen="lesson";TU.support=p.dial<=-2;
 const steps=["intro"];if(srsDue(p).length>=3)steps.push("warm");steps.push("listen","check","words","grammar","practice","write","shadow");if(hasKey())steps.push("talk");steps.push("end");
 const LS=TU.les={L,steps,i:-1,first:0,n:0,by:{},errs:[],talk:null,write:null,shadow:null,sub:null};
 // after a break the lesson goes on where it stopped: the step, the answers so far, and how many tasks of the step were done
 const pos=resume&&p.next&&p.next.pos;if(pos&&Array.isArray(pos.steps)&&pos.i>0&&pos.i<pos.steps.length-1){Object.assign(LS,{steps:pos.steps,i:pos.i-1,first:pos.first||0,n:pos.n||0,by:pos.by||{},errs:pos.errs||[],talk:pos.talk||null,write:pos.write||null,shadow:pos.shadow===undefined?null:pos.shadow,sub:pos.sub||null,keepSub:true})}else if(p.next)delete p.next.pos;
 const savePos=()=>{if(TU.les!==LS||!p.next||p.next.les!==L)return;p.next.pos={steps:LS.steps,i:LS.i,first:LS.first,n:LS.n,by:LS.by,errs:LS.errs,talk:LS.talk,write:LS.write,shadow:LS.shadow,sub:LS.sub};keep()};
 const run=(list,o)=>{const sub=LS.sub&&LS.sub.step===LS.i&&LS.sub.st?LS.sub:null;return runItems(list,Object.assign({},o,{skip:sub?sub.k:0,pre:sub?sub.st:null,onItem:(k,st)=>{LS.sub={step:LS.i,k,st:{first:st.first,by:st.by,errs:[...st.errs0,...st.wrong.filter(errKeep).map(errOf)]}};savePos()}}))};
 // everything Lena will say is prepared ahead, in the order it is needed
 warmLesson(L);
 const on=name=>TU.les===LS&&LS.steps[LS.i]===name&&TU.screen==="lesson";
 const tally=st=>{LS.first+=st.first;LS.n+=st.n;for(const k in st.by){const b=LS.by[k]||(LS.by[k]=[0,0]);b[0]+=st.by[k][0];b[1]+=st.by[k][1]}LS.errs.push(...(st.errs0||[]),...st.wrong.filter(errKeep).map(errOf));LS.sub=null};
 const next=()=>{if(TU.les!==LS)return;stopSay();stopListen();LS.i++;if(LS.keepSub)LS.keepSub=false;else LS.sub=null;const s=LS.steps[LS.i];if(s!=="end")savePos();prog(LS.steps,LS.i);setSub("");bar(L.title||t("today"));STEP[s]()};
 const STEP={
  intro(){h(`<div class="card tu-center"><p class="eyebrow">${esc(fill(t("lessonOf"),{a:Math.min(8,p.unit+1),b:8}))} · ${p.level}</p><h2 class="tu-h2">${esc(L.title||unitTitle(p,p.level,Math.min(7,p.unit)))}</h2><p class="tu-goal"><span>${esc(t("goal"))}</span> ${esc(L.goal)}</p><button class="btn primary" id="tuGo">${esc(t("go"))}</button></div>`);
   $("tuGo").onclick=next;say(t("goal")+" "+L.goal,p.from)},
  warm(){const all=p.srs,items=srsDue(p).slice(0,4).map(x=>{const ds=shuf(all.filter(y=>y!==x&&norm(y.t)!==norm(x.t))).slice(0,2).map(y=>y.t);return{type:"mc",head:fill(t("howSay"),{l:cap(LN[p.from][p.to])}),q:x.n,native:true,opts:[x.t,...ds],a:0,sayT:x.t,sk:"vocab",srs:x}}).filter(x=>x.opts.length>=2);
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
   $("tuGo").onclick=()=>{stopSay();const pool=shuf(L.vocab).slice(0,p.mins<=5?3:4),items=pool.map((x,i)=>{const others=shuf(L.vocab.filter(y=>y!==x));return i%2?{type:"mc",head:fill(t("howSay"),{l:cap(LN[p.from][p.to])}),q:x.n,native:true,opts:[x.t,...others.slice(0,2).map(y=>y.t)],a:0,sayT:x.t,sk:"vocab"}:{type:"mc",head:t("meaning"),q:x.t,opts:[x.n,...others.slice(0,2).map(y=>y.n)],a:0,sayT:"",auto:x.t,sk:"vocab"}});
    run(items,{title:t("stepWords"),requeue:false,onDone:st=>{tally(st);next()}})}},
  grammar(){const g=L.grammar;h(count(t("stepGrammar"))+gramCard(g)+`<button class="btn primary" id="tuGo">${esc(t("next"))}</button>`);gramWire(g);$("tuGo").onclick=next;
   (async()=>{let r=await say((g.title?g.title+". ":"")+g.explain,p.from);for(const x of g.examples){if(r!=="ok"||!on("grammar"))return;r=await say(x.t,p.to,{tr:x.n})}})()},
  practice(){sayLine("practice");run(L.exercises.map(x=>Object.assign({sk:x.type==="translate"?"write":"grammar"},x)),{title:t("stepPractice"),onDone:st=>{tally(st);next()}})},
  write(){const max=lvI()<=0?7:11,cand=L.dialogue.lines.map(x=>x.t).filter(s=>{const n=words(s).length;return n>=3&&n<=max}),dict=shuf(cand).slice(0,p.mins<=10?1:2).map(s=>({type:"dict",t:s,sk:"write"}));
   const task=()=>{if(!on("write"))return;if(p.mins<=5||!L.write.task||!hasKey())return next();writeView({task:L.write.task,model:L.write.model,title:t("stepWrite"),skip:true,onDone:r=>{LS.write=r;next()}})};
   if(LS.sub&&LS.sub.step===LS.i&&LS.sub.dictDone)return task();
   if(dict.length)run(dict,{title:t("stepWrite"),requeue:false,onDone:st=>{tally(st);LS.sub={step:LS.i,dictDone:true};savePos();task()}});else task()},
  shadow(){const items=L.shadow.slice(0,p.mins<=5?2:3);let i=0,sum=0,tried=0;const fin=()=>{LS.shadow=tried?sum/tried:null;next()};
   const one=()=>{const x=items[i];if(!x)return fin();let tries=0,best=0,busy=false;
    h(count(t("stepShadow"),`${i+1} / ${items.length}`)+`<div class="card tu-q"><p class="eyebrow">${esc(t("shadowT"))}</p><p class="tu-qt tu-big" id="tuSh"${tl()}>${esc(x.t)}</p><p class="muted">${esc(x.n)}</p><p class="tu-s" id="tuSt">${esc(micOK()?t("tapMic"):t("noMic"))}</p><div class="tu-microw"><button class="btn ghost" id="tuRe">${IC.play}</button>${micOK()?`<button class="tu-mic" id="tuMic" aria-label="${esc(t("say"))}">${IC.mic}</button>`:""}<button class="btn" id="tuGo">${esc(t("next"))}</button></div></div>`);
    const st=$("tuSt"),mb=$("tuMic");$("tuRe").onclick=()=>{stopListen();say(x.t,p.to,{sub:false})};$("tuGo").onclick=()=>{if(tries){sum+=best;tried++}i++;one()};
    if(mb)mb.onclick=async()=>{if(busy)return stopListen();busy=true;mb.classList.add("on");st.textContent=t("speakNow");
     const r=await listen({code:codeOf(p.to),expect:x.t,phrases:words(x.t),quietMs:1400,finalMs:500,maxMs:12000,onText:s=>{st.textContent=s}});busy=false;if(!on("shadow")||!$("tuSh"))return;mb.classList.remove("on");
     if(r.err==="denied"||r.err==="nomic"||r.err==="lang"){st.textContent=t(r.err==="denied"?"micDenied":"noMic");mb.remove();return}
     if(!r.text){st.textContent=t("tapMic");return}tries++;const A=align(x.t,r.text);best=Math.max(best,A.ratio);$("tuSh").innerHTML=marked(x.t,A.hit);
     const lvl=A.ratio>=.85?"goodPron":A.ratio>=.6?"okPron":"weakPron";st.textContent=`${t("heard")}: «${r.text}» – ${t(lvl)}`;const F=getFace();if(F)F.react(A.ratio>=.85?"praise":"nod");
     if(A.ratio>=.85||tries>=2)$("tuGo").classList.add("primary");if(A.ratio<.6&&tries<2)say(x.t,p.to,{sub:false})};
    say(x.t,p.to,{sub:false})};
   sayLine("shadow").then(()=>{if(on("shadow"))one()})},
  talk(){const rp=L.roleplay;sayLine("talk").then(()=>{if(!on("talk"))return;talk({mode:"role",scene:rp.scene,goals:rp.goals,phrases:rp.phrases,opener:rp.opener,max:p.mins<=5?3:[4,5,6,7][lvI()],onDone:r=>{LS.talk=r;next()}})})},
  end(){const acc=LS.n?LS.first/LS.n:1,lv0=p.level,u0=Math.min(7,p.unit);
   for(const k in LS.by)skillAdd(p,k,LS.by[k][0]/LS.by[k][1],LS.by[k][1]>=3?1:.6);
   if(LS.shadow!==null)skillAdd(p,"speak",LS.shadow);if(LS.talk)skillAdd(p,"speak",LS.talk.cope,1.3);
   errAdd(p,LS.errs.slice(0,4));
   srsAdd(p,L.vocab);const g=L.grammar;if(g.title){p.gr=p.gr.filter(x=>!(x.lv===lv0&&x.u===u0));p.gr.push({lv:lv0,u:u0,title:g.title,explain:g.explain,pattern:g.pattern,examples:g.examples,tip:g.tip,rule:GRAM[p.to][lv0][u0]});if(p.gr.length>40)p.gr.shift()}
   const res=afterLesson(p,acc);touchStreak(p);p.lessons++;p.next=null;const pts=reward(p,10+LS.first*2+(LS.talk?5:0)+(LS.write?5:0));TU.les=null;TU.support=false;keep();if(hasKey())prepare(p).catch(()=>{});
   const msg=res.levelUp?`${t("levelUp")} ${res.levelUp}!`:res.repeat?t("repeat"):res.move==="harder"?t("harder"):res.move==="easier"?t("easier"):"";
   const to=res.offer==="up"?LEVELS[LEVELS.indexOf(p.level)+1]:res.offer==="down"?LEVELS[LEVELS.indexOf(p.level)-1]:"";
   h(`<div class="card tu-center"><div class="tu-done">✓</div><h2 class="tu-h2">${esc(t("done"))}</h2><p class="tu-score"><b>${LS.first} / ${LS.n}</b> ${esc(t("score"))}</p>${pts?`<p class="tu-pts">${esc((typeof gainTxt==="function"?gainTxt(pts):"+"+pts)+" "+t("earned"))}</p>`:""}${msg?`<p class="tu-adapt">${esc(msg)}</p>`:""}
    ${to?`<div class="tu-offer"><p>${esc(fill(t(res.offer==="up"?"jumpQ":"downQ"),{lv:to}))}</p><div class="row"><button class="btn primary" id="tuOy">${esc(t(res.offer==="up"?"jumpYes":"downYes"))}</button><button class="btn ghost" id="tuOn">${esc(t("jumpNo"))}</button></div></div>`:""}
    <p class="muted tu-s">${esc(t("nextReady"))}</p><button class="btn primary" id="tuGo">${esc(t("home"))}</button></div>`);
   const F=getFace();if(F)F.react("praise");sayLine("bye");$("tuGo").onclick=()=>go("home");
   if(to){$("tuOn").onclick=()=>body().querySelector(".tu-offer").remove();$("tuOy").onclick=()=>{setLevel(p,to);keep();prepare(p).catch(()=>{});body().querySelector(".tu-offer").innerHTML=`<p><b>${esc(cap(LN[p.from][p.to]))} ${to}</b></p>`}}
   if(res.levelUp){try{celebrate(`${cap(LN[p.from][p.to])} ${res.levelUp}`,t("levelUp")+" "+res.levelUp+"!")}catch(e){}}}};
 if(LS.i>=0){bar(L.title||t("today"));prog(LS.steps,LS.i+1);h(`<div class="card tu-center"><p>${esc(C.line("back").text)}</p></div>`);sayLine("back").then(()=>{if(TU.les===LS)next()})}else next()}
// a break: Lena stops talking and listening; the learner goes on or leaves – the place is kept either way
function pause(){if(!TU.les||TU.screen!=="lesson"||$("tuPauseBox"))return;stopSay();stopListen();const LS=TU.les,el=document.createElement("div");el.className="tu-pause";el.id="tuPauseBox";
 el.innerHTML=`<div class="card tu-center"><h2 class="tu-h2">${esc(t("paused"))}</h2><p class="muted">${esc(fill(t("stepOf"),{a:LS.i+1,b:LS.steps.length}))}</p><p class="muted tu-s">${esc(t("stopNote"))}</p><button class="btn primary" id="tuGoOn">${esc(t("goOn"))}</button><button class="btn ghost" id="tuStop">${esc(t("stopSave"))}</button></div>`;
 $("tuRoot").appendChild(el);$("tuGoOn").onclick=()=>el.remove();$("tuStop").onclick=stopLesson}
function stopLesson(){const b=$("tuPauseBox");if(b)b.remove();stopSay();stopListen();TU.les=null;TU.talk=null;TU.support=false;keep();go("home")}

/* ================= grammar card (lesson and notebook) ================= */
function gramCard(g){return `<div class="card tu-gr"><h2 class="tu-h2">${esc(g.title)}</h2><p>${esc(g.explain)}</p>${g.pattern&&g.pattern.length?`<table class="tu-tab"${tl()}>${g.pattern.map(r=>`<tr>${r.map((c,i)=>i?`<td>${esc(c)}</td>`:`<th>${esc(c)}</th>`).join("")}</tr>`).join("")}</table>`:""}
 ${g.examples&&g.examples.length?`<p class="eyebrow">${esc(t("examples"))}</p>${g.examples.map((x,i)=>`<button class="tu-ex" data-i="${i}">${IC.play}<span><b${tl()}>${esc(x.t)}</b><small>${esc(x.n)}</small></span></button>`).join("")}`:""}${g.tip?`<p class="tu-tip">${esc(g.tip)}</p>`:""}</div>`}
function gramWire(g,root){(root||body()).querySelectorAll(".tu-ex").forEach(el=>el.onclick=()=>say(g.examples[+el.dataset.i].t,P().to,{sub:false}))}

/* ================= writing: a short text that Lena corrects and explains ================= */
function writeView(o){const p=P(),min=WLEN[p.level][0];if(!TU.les)bar(t("mWrite"));
 h(count(o.title||t("writeT"))+`<div class="card tu-q" id="tuItem"><p class="eyebrow">${esc(t("writeT"))} · ${esc(t("wlen")[lvI()])}</p><p class="tu-qt">${esc(o.task)}</p>${o.err?`<p class="tu-warn">${esc(o.err)}</p>`:""}${field({area:true,rows:5,ph:t("writePh"),value:o.value||""})}<div class="row tu-wrap"><small class="muted" id="tuWc"></small><button class="btn primary" id="tuCheck">${esc(t("check"))}</button>${o.skip?`<button class="btn ghost" id="tuSk">${esc(t("skip"))}</button>`:""}</div></div>`);
 const el=fieldWire(),cnt=()=>{const n=words(el.value).length;$("tuWc").textContent=`${n} · ${fill(t("writeMin"),{n:min})}`;return n};el.oninput=cnt;cnt();
 const sk=$("tuSk");if(sk)sk.onclick=()=>o.onDone(null);
 $("tuCheck").onclick=async()=>{const text=el.value.trim();if(cnt()<Math.max(3,Math.round(min*.6))){$("tuWc").classList.add("tu-warnc");return el.focus()}
  const scr=TU.screen;wait(t("writeCheck"));let j=null;try{j=await ask(writePrompt(p,o.task,text),{maxTokens:1800})}catch(e){}
  if(TU.screen!==scr||!body().querySelector(".tu-wait"))return;faceState("idle");
  if(!j||typeof j.corrected!=="string")return writeView(Object.assign({},o,{value:text,err:t("errLoad")}));
  if(j.ontask===false)return writeView(Object.assign({},o,{value:text,err:j.tip||t("errLoad")}));
  const fixes=(Array.isArray(j.fixes)?j.fixes:[]).filter(f=>f&&f.orig&&f.better&&String(f.orig)!==String(f.better)).slice(0,8),sc=j.score||{},val=["content","grammar","vocab","spelling"].reduce((a,k)=>a+Math.max(0,Math.min(3,+sc[k]||0)),0)/12;
  skillAdd(p,"write",val,1.4);errAdd(p,fixes.filter(f=>f.type!=="sp").slice(0,3));if(LEVELS.includes(j.cefr)){p.est.push(j.cefr);if(p.est.length>6)p.est.shift()}keep();
  // mark the mistakes in the learner's own text
  const spans=[];for(const [i,f] of fixes.entries()){let k=-1,from=0;while((k=text.indexOf(f.orig,from))>=0){if(!spans.some(s=>k<s.b&&k+f.orig.length>s.a))break;from=k+1}if(k>=0)spans.push({a:k,b:k+f.orig.length,i})}
  spans.sort((x,y)=>x.a-y.a);let mine="",at=0;for(const s of spans){mine+=esc(text.slice(at,s.a))+`<mark>${esc(text.slice(s.a,s.b))}</mark>`;at=s.b}mine+=esc(text.slice(at));
  h(count(o.title||t("writeT"))+`<div class="card tu-corr">${j.strong?`<p class="tu-strong">${esc(j.strong)}</p>`:""}<p class="eyebrow">${esc(t("yourText"))}</p><p class="tu-mine"${tl()}>${mine}</p>
   <p class="eyebrow">${esc(t("corrected"))}</p><button class="tu-ex" id="tuRd">${IC.play}<span><b${tl()}>${esc(j.corrected)}</b></span></button>
   ${fixes.length?`<ul class="tu-fixes">${fixes.map(f=>`<li><span${tl()}><s>${esc(f.orig)}</s> → <b>${esc(f.better)}</b></span><i class="tu-tag">${esc(t("et")[f.type]||t("et").gr)}</i>${f.why?`<small>${esc(f.why)}</small>`:""}</li>`).join("")}</ul>`:`<p class="tu-strong">${esc(t("noErr"))}</p>`}
   ${j.tip?`<p class="tu-tip"><b>${esc(t("nextTip"))}:</b> ${esc(j.tip)}</p>`:""}${o.model?`<details class="tu-model"><summary>${esc(t("modelAns"))}</summary><p${tl()}>${esc(o.model)}</p></details>`:""}</div><button class="btn primary" id="tuGo">${esc(t("next"))}</button>`);
  $("tuRd").onclick=()=>say(j.corrected,p.to,{sub:false});$("tuGo").onclick=()=>{stopSay();o.onDone({val,n:fixes.length})};const F=getFace();if(F)F.react(fixes.length<=1?"praise":"nod");if(j.strong)say(j.strong,p.from)}}
function freeWrite(){const p=P();TU.screen="write";$("tuRoot").dataset.screen="write";bar(t("mWrite"));
 h(`<div class="card"><h2 class="tu-h2">${esc(t("mWrite"))}</h2><p class="muted">${esc(t("writeSub"))}</p><p class="eyebrow">${esc(t("chooseTopic"))}</p><div class="tu-chips">${t("topics").slice(0,6).map((x,i)=>`<button class="tu-chip" data-i="${i}">${esc(x)}</button>`).join("")}</div>${hasKey()?"":`<p class="tu-warn">${esc(t("needKey"))}</p>`}</div>`);
 body().querySelectorAll(".tu-chip").forEach(b=>b.onclick=()=>{if(!hasKey())return;writeView({task:fill(t("writeTask"),{x:t("topics")[+b.dataset.i]})+" ("+t("wlen")[lvI()]+")",onDone:r=>{if(r){touchStreak(p);reward(p,8);keep()}go("home")}})})}

/* ================= speaking with Lena ================= */
function talk(o){const p=P(),k=TU.talk={mode:o.mode,scene:o.scene||"",goals:o.goals||[],phrases:o.phrases||[],topic:o.topic||"",max:o.max,hist:[],cope:[],turns:0,hint:"",busy:true,voice:false,fixes:[],done:false};let hearing=false;
 if(!TU.les)bar(t("freeTalk"));
 h(count(t(o.mode==="role"?"roleT":"freeTalk"))+`${o.mode==="role"?`<details class="card tu-scene"><summary><b>${esc(t("yourGoals"))}</b> <span>${esc(k.goals.join(" · "))}</span></summary><p>${esc(k.scene)}</p>${k.phrases.length?`<p class="eyebrow">${esc(t("useful"))}</p><div class="tu-phr">${k.phrases.map((x,i)=>`<button class="tu-chip" data-i="${i}" title="${esc(x.n)}"${tl()}>${esc(x.t)}</button>`).join("")}</div>`:""}</details>`:""}
  <div class="tu-msgs" id="tuMsgs"></div>
  <div class="tu-dock"><div class="tu-hintbox" id="tuHint" hidden></div><p class="muted tu-s" id="tuSt">${esc(micOK()?"":t("noMic"))}</p>
   <div class="tu-say">${micOK()?`<button class="tu-mic" id="tuMic" aria-label="${esc(t("say"))}">${IC.mic}</button>`:""}<div class="tu-type">${field({ph:t("writeMsg")})}<button class="btn small primary" id="tuSend">${esc(t("send"))}</button></div></div>
   <div class="row tu-wrap"><button class="btn small ghost" id="tuHelp">${esc(t("helpMe"))}</button><button class="btn small ghost" id="tuEnd">${esc(t("finish"))}</button></div></div>`);
 const msgs=$("tuMsgs"),st=$("tuSt"),inp=fieldWire(()=>send()),mb=$("tuMic"),mine=()=>TU.talk===k;
 const down=()=>{try{const m=document.querySelector("main");if(m)m.scrollTo({top:m.scrollHeight,behavior:"smooth"})}catch(e){}};
 const add=(who,text,tr)=>{const el=document.createElement("div");el.className="tu-b "+who;el.innerHTML=`<span${tl()}>${esc(text)}</span>${tr?`<em${lvI()<=1?"":" hidden"}>${esc(tr)}</em>`:""}`;if(who==="t")el.onclick=()=>{const e=el.querySelector("em");if(e)e.hidden=false;if(!k.busy&&!hearing)say(text,p.to,{sub:false})};msgs.appendChild(el);down();return el};
 const lena=async(text,tr)=>{k.hist.push({who:"t",text});add("t",text,tr);await say(text,p.to,{tr:lvI()<=1?tr:""})};
 body().querySelectorAll(".tu-phr .tu-chip").forEach(b=>b.onclick=()=>{if(!k.busy&&!hearing)say(k.phrases[+b.dataset.i].t,p.to,{tr:k.phrases[+b.dataset.i].n})});
 async function reply(){let j=null;const dots=setTimeout(()=>{if(mine()&&k.busy){faceState("thinking");st.textContent=t("thinking")}},600);
  for(let a=0;a<2&&!j;a++){try{let early=false;
    const r=await sample(turnPrompt(p,k),{modelTier:"quick",maxTokens:500,onText:({text})=>{if(early)return;const m=/"reply"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(text||"");if(!m)return;early=true;try{warm([JSON.parse('"'+m[1]+'"')],p.to,2,true)}catch(e){}}});
    const tx=String(r&&r.text||""),x=tx.indexOf("{"),y=tx.lastIndexOf("}");j=x>=0&&y>x?JSON.parse(tx.slice(x,y+1)):null;if(!j||!j.reply)j=null}catch(e){if(e&&(e.code==="no_key"||e.code==="bad_key"))break}}
  clearTimeout(dots);if(mine())st.textContent="";return j}
 async function turn(text,spoken){text=String(text||"").trim();if(k.busy||k.done||!text)return;k.busy=true;k.voice=!!spoken;k.turns++;k.hist.push({who:"u",text});const mineEl=add("u",text);$("tuHint").hidden=true;inp.value="";{const F=getFace();if(F)F.react("nod")}
  const j=await reply();if(!mine())return;
  if(!j){k.hist.pop();k.turns--;mineEl.remove();inp.value=text;faceState("idle");st.textContent=t("errLoad");k.busy=false;return}
  if(j.fix&&j.fix.better&&norm(j.fix.better)!==norm(text)){k.fixes.push({said:text,better:j.fix.better,why:j.fix.why||""});const f=document.createElement("div");f.className="tu-fix";f.innerHTML=`<b>${esc(t("better"))}:</b> <span${tl()}>${esc(j.fix.better)}</span>${j.fix.why?`<small>${esc(j.fix.why)}</small>`:""}`;mineEl.appendChild(f);down()}
  if(["hard","ok","easy"].includes(j.cope))k.cope.push(j.cope);k.hint=String(j.hint||"");if(k.hint)warm([k.hint],p.to,.5);
  const over=!!j.done||k.turns>k.max;await lena(String(j.reply),String(j.tr||""));if(!mine())return;k.busy=false;if(over)return finish();if(k.voice&&micOK())hear()}
 async function hear(){if(k.busy||k.done||!mb)return;if(hearing)return stopListen();hearing=true;mb.classList.add("on");st.textContent=t("speakNow");
  const r=await listen({code:codeOf(p.to),phrases:[...k.phrases.flatMap(x=>words(x.t)),...words(k.hint)],onText:s=>{st.textContent=s},quietMs:p.kid||lvI()<=1?2300:1900,finalMs:p.kid||lvI()<=1?1200:900,maxMs:40000});hearing=false;if(!mine()||!$("tuMsgs"))return;mb.classList.remove("on");
  if(r.err==="denied"||r.err==="nomic"||r.err==="lang"){st.textContent=t(r.err==="denied"?"micDenied":"noMic");mb.remove();return}st.textContent="";if(r.text)turn(r.text,true);else st.textContent=t("tapMic")}
 const send=()=>{stopListen();turn(inp.value,false)};$("tuSend").onclick=send;if(mb)mb.onclick=hear;
 $("tuHelp").onclick=()=>{if(k.busy||!k.hint)return;const el=$("tuHint");el.hidden=false;el.innerHTML=`${esc(t("hintIs"))}: <b${tl()}>${esc(k.hint)}</b>`;k.cope.push("hard");stopListen();say(k.hint,p.to,{sub:false})};
 $("tuEnd").onclick=()=>finish();
 async function finish(){if(k.done)return;k.done=true;stopListen();stopSay();const mineN=k.hist.filter(x=>x.who==="u").length;if(!mineN){TU.talk=null;return o.onDone(null)}
  wait(t("feedback")+" …");let f=null;try{f=await ask(feedbackPrompt(p,k),{maxTokens:900})}catch(e){}if(!mine())return;TU.talk=null;faceState("idle");f=f&&typeof f==="object"?f:{};
  const cv={hard:.4,ok:.75,easy:1},cope=k.cope.length?k.cope.reduce((a,c)=>a+cv[c],0)/k.cope.length:.7;if(LEVELS.includes(f.cefr)){p.est.push(f.cefr);if(p.est.length>6)p.est.shift()}
  const focus=(Array.isArray(f.focus)&&f.focus.length?f.focus:k.fixes).filter(x=>x&&x.better).slice(0,3),strong=(Array.isArray(f.strong)?f.strong:[]).filter(x=>typeof x==="string").slice(0,3),phr=(Array.isArray(f.phrases)?f.phrases:[]).filter(x=>x&&x.t&&x.n).slice(0,3);
  errAdd(p,focus);srsAdd(p,phr);keep();
  h(count(t("feedback"))+`<div class="card tu-corr">${f.msg?`<p class="tu-strong">${esc(f.msg)}</p>`:""}${strong.length?`<p class="eyebrow">${esc(t("strong"))}</p><ul class="tu-list">${strong.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}
   ${focus.length?`<p class="eyebrow">${esc(t("focus"))}</p><ul class="tu-fixes">${focus.map(x=>`<li><span${tl()}>${x.said?`<s>${esc(x.said)}</s> → `:""}<b>${esc(x.better)}</b></span>${x.why?`<small>${esc(x.why)}</small>`:""}</li>`).join("")}</ul>`:""}
   ${phr.length?`<p class="eyebrow">${esc(t("newWords"))}</p><ul class="tu-list">${phr.map(x=>`<li><b${tl()}>${esc(x.t)}</b> – ${esc(x.n)}</li>`).join("")}</ul>`:""}</div><button class="btn primary" id="tuGo">${esc(t("next"))}</button>`);
  const F=getFace();if(F)F.react("praise");if(f.msg)say(f.msg,p.from);$("tuGo").onclick=()=>{stopSay();o.onDone({cope,turns:mineN})}}
 // Lena opens: with the lesson's first line, or with her own in a free conversation
 (async()=>{if(o.opener){await lena(o.opener,"");if(mine())k.busy=false;return}const j=await reply();if(!mine())return;if(!j){st.textContent=t("errLoad");k.done=true;return}k.hint=String(j.hint||"");await lena(String(j.reply),String(j.tr||""));if(mine())k.busy=false})()}
function freeTalk(){const p=P();TU.screen="talk";$("tuRoot").dataset.screen="talk";bar(t("freeTalk"));
 h(`<div class="card"><h2 class="tu-h2">${esc(t("freeTalk"))}</h2><p class="muted">${esc(t("freeSub"))}</p><p class="eyebrow">${esc(t("chooseTopic"))}</p><div class="tu-chips">${t("topics").map((x,i)=>`<button class="tu-chip" data-i="${i}">${esc(x)}</button>`).join("")}</div>${hasKey()?"":`<p class="tu-warn">${esc(t("needKey"))}</p>`}</div>`);
 body().querySelectorAll(".tu-chip").forEach(b=>b.onclick=()=>{if(!hasKey())return;const i=+b.dataset.i,last=i===t("topics").length-1;TU.support=false;
  talk({mode:"free",topic:last?"a topic you choose that fits the learner's interests and age":t("topics")[i],max:[5,6,8,10][lvI()],onDone:r=>{if(r){skillAdd(p,"speak",r.cope,1.3);touchStreak(p);reward(p,8);keep()}go("home")}})})}

/* ================= grammar notebook and targeted practice ================= */
function grammar(){const p=P();TU.screen="gram";$("tuRoot").dataset.screen="gram";bar(t("gramBook"));const u=Math.min(7,p.unit),now={title:unitTitle(p,p.level,u),explain:GRAM[p.to][p.level][u],rule:"",_now:true},list=p.gr.slice().reverse();
 h(`<div><h1 class="tu-h1">${esc(t("gramBook"))}</h1><p class="muted">${esc(list.length?t("gramSub"):t("gramEmpty"))}</p></div>
  ${list.map((g,i)=>`<details class="tu-gd"><summary><span><b>${esc(g.title)}</b><small>${g.lv} · ${esc(fill(t("lessonOf"),{a:g.u+1,b:8}))}</small></span></summary>${gramCard(g)}<button class="btn primary" data-d="${i}">${esc(t("drill"))}</button></details>`).join("")}
  ${hasKey()?`<button class="btn${list.length?"":" primary"}" id="tuNow">${esc(t("drill"))}: ${esc(now.title)}</button>`:`<p class="tu-warn">${esc(t("needKey"))}</p>`}`);
 body().querySelectorAll(".tu-gd").forEach((d,i)=>gramWire(list[i],d));
 const drill=async g=>{if(!hasKey())return;wait(t("drillPrep"));let ex=[];try{const j=await ask(drillPrompt(p,g),{maxTokens:3000});ex=fixEx(j&&j.exercises)}catch(e){}if(TU.screen!=="gram"||!body().querySelector(".tu-wait"))return;faceState("idle");
  if(ex.length<3){h(`<div class="card tu-center"><p class="tu-warn">${esc(t("errLoad"))}</p><button class="btn" id="tuGo">${esc(t("back"))}</button></div>`);$("tuGo").onclick=grammar;return}
  TU.support=p.dial<=-2;runItems(ex.map(x=>Object.assign({sk:"grammar"},x)),{title:g.title,onDone:st=>{skillAdd(p,"grammar",st.n?st.first/st.n:1);errAdd(p,st.wrong.slice(0,3).map(errOf));touchStreak(p);const pts=reward(p,4+st.first);keep();result(st,pts,grammar)}})};
 body().querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>drill(list[+b.dataset.d]));const n=$("tuNow");if(n)n.onclick=()=>drill(now)}
function result(st,pts,again){h(`<div class="card tu-center"><div class="tu-done">✓</div><p class="tu-score"><b>${st.first} / ${st.n}</b> ${esc(t("score"))}</p>${pts?`<p class="tu-pts">${esc((typeof gainTxt==="function"?gainTxt(pts):"+"+pts)+" "+t("earned"))}</p>`:""}<div class="row"><button class="btn primary" id="tuGo">${esc(t("home"))}</button>${again?`<button class="btn ghost" id="tuAg">${esc(t("again"))}</button>`:""}</div></div>`);
 const F=getFace();if(F)F.react("praise");sayLine("good");$("tuGo").onclick=()=>go("home");const a=$("tuAg");if(a)a.onclick=again}

/* ================= words: spaced repetition ================= */
function review(){const p=P();TU.screen="words";$("tuRoot").dataset.screen="words";bar(t("review"));const due=srsDue(p).slice(0,12);
 if(due.length<1){h(`<div class="card tu-center"><h2 class="tu-h2">${esc(t("review"))}</h2><p>${esc(p.srs.length?t("noDue"):t("gramEmpty"))}</p><button class="btn primary" id="tuGo">${esc(t("home"))}</button></div>`);$("tuGo").onclick=()=>go("home");return}
 // young words are recognised, older ones are written from memory
 const items=due.map(x=>{const ds=shuf(p.srs.filter(y=>y!==x&&norm(y.t)!==norm(x.t))).slice(0,2).map(y=>y.t);return (x.box||1)<=2&&ds.length>=2?{type:"mc",head:fill(t("howSay"),{l:cap(LN[p.from][p.to])}),q:x.n,native:true,opts:[x.t,...ds],a:0,sayT:x.t,sk:"vocab",srs:x}:{type:"translate",head:fill(t("howSay"),{l:cap(LN[p.from][p.to])}),n:x.n,a:[x.t,x.t.replace(/^(der|die|das|le|la|les|l'|un|une|o|a|os|as|um|uma|the|to|a|an)\s+/i,"")],nojudge:true,sk:"vocab",srs:x}});
 TU.support=false;runItems(items,{title:t("review"),requeue:false,onDone:st=>{skillAdd(p,"vocab",st.n?st.first/st.n:1);touchStreak(p);const pts=reward(p,Math.min(10,st.first));keep();result(st,pts)}})}

window.__TU_MODES={lesson,freeTalk,freeWrite,grammar,review,pause,stopLesson,warmLesson};
window.TUTOR={open(){shell();const F=getFace();if(F){F.pause(false);F.resize()}if(!TU.started){TU.started=1;const st=store();TU.P=null;go("who")}},
 leave(){stopSay();stopListen();const F=getFace();if(F)F.pause(true)},_:C};
})();

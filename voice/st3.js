// PokeLearn-Stimme: Supertonic 3 (Supertone, OpenRAIL-M) running entirely on the device in a Web Worker.
// One model for German, French and English, five female (F1–F5) and five male (M1–M5) voices; reads any text.
// Weights are int8 (weight-only, ~100 MB together), downloaded once and kept in the browser cache.
const BASE = new URL("./", self.location.href).href;
const DIR = BASE + "st3/";
const STEPS = 8;   // 8 flow steps: clearly more natural than 5 (UTMOS 4.04 vs 3.81), no gain beyond 8
let ort = null, cfg = null, idx = null, S = null, loading = null;
const styles = {};
const post = m => self.postMessage(m);

async function cache() { try { return await caches.open("pokelearn-st3-v1") } catch (e) { return null } }
async function get(url, onBytes) {
  const c = await cache();
  if (c) { const hit = await c.match(url); if (hit) { const b = new Uint8Array(await hit.arrayBuffer()); onBytes && onBytes(b.length, b.length); return b } }
  const r = await fetch(url); if (!r.ok) throw new Error("download " + r.status + " " + url.split("/").pop());
  const total = +r.headers.get("content-length") || 0; let got = 0; const parts = [];
  const rd = r.body.getReader(); for (; ;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length; onBytes && onBytes(got, total) }
  const b = new Uint8Array(got); let o = 0; for (const p of parts) { b.set(p, o); o += p.length }
  if (c) { try { await c.put(url, new Response(b.slice(0))) } catch (e) { } }
  return b;
}
const SIZES = { duration_predictor: 3.7e6, text_encoder: 9.7e6, vector_estimator: 65.6e6, vocoder: 25.8e6 };
// engine: WebGPU (graphics chip, many times faster – iPhone/iPad with iOS 26, Mac, Chrome) when it works, otherwise the CPU (wasm)
let engine = "", stepsNow = STEPS;
async function makeSessions(eps, prog) {
  const names = ["duration_predictor", "text_encoder", "vector_estimator", "vocoder"], got = {}, all = Object.values(SIZES).reduce((a, b) => a + b, 0), sess = {};
  for (const n of names) {
    const b = await get(DIR + n + ".onnx", g => { got[n] = g; prog("model", Object.values(got).reduce((a, x) => a + x, 0), all) });
    // the small text models stay on the CPU (dynamic shapes, tiny work); the flow model and the vocoder go to the GPU
    const ep = (n === "vector_estimator" || n === "vocoder") ? eps : ["wasm"];
    sess[n] = await ort.InferenceSession.create(b, { executionProviders: ep, graphOptimizationLevel: "disabled", enableCpuMemArena: false, enableMemPattern: false });
    post({ type: "tick" });
  }
  return sess;
}
async function gpuOK() {
  try { if (self.__noGPU || !self.navigator || !navigator.gpu) return false; const a = await navigator.gpu.requestAdapter(); return !!a } catch (e) { return false }
}
function load(prog) {
  if (S) return Promise.resolve();
  if (loading) return loading;
  loading = (async () => {
    prog("start", 0, 1);
    const gpu = await gpuOK();
    if (!ort) { ort = await import(BASE + (gpu ? "ort/ort.webgpu.min.mjs" : "ort/ort.wasm.min.mjs")); ort.env.wasm.wasmPaths = BASE + "ort/"; ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 1) : 1; ort.env.wasm.proxy = false }
    cfg = JSON.parse(new TextDecoder().decode(await get(DIR + "tts.json")));
    idx = JSON.parse(new TextDecoder().decode(await get(DIR + "unicode_indexer.json")));
    if (gpu) {
      try {
        S = await makeSessions(["webgpu"], prog); engine = "webgpu";
        // check once that the graphics chip gives real speech (some drivers return silence or NaN)
        const t0 = Date.now(), r = await Promise.race([synthRaw("Hallo, wie geht es dir heute?", "de", "F3", .9, STEPS), new Promise((_, rej) => setTimeout(() => rej(new Error("gpu too slow")), self.__gpuWait || 12000))]);
        let pk = 0, bad = false; for (let i = 0; i < r.audio.length; i++) { const v = r.audio[i]; if (!Number.isFinite(v)) { bad = true; break } if (Math.abs(v) > pk) pk = Math.abs(v) }
        if (bad || pk < .02 || r.audio.length < r.sr * .8) throw new Error("gpu output invalid");
        post({ type: "info", engine, ms: Date.now() - t0 });
      } catch (e) { post({ type: "info", engine: "webgpu-failed", message: String(e && e.message || e) }); try { for (const k in (S || {})) S[k].release && S[k].release() } catch (x) { } S = null; engine = "" }
    }
    if (!S) { S = await makeSessions(["wasm"], prog); engine = "wasm"; post({ type: "info", engine }) }
    prog("ready", 1, 1);
  })().catch(e => { loading = null; S = null; throw e });
  return loading;
}
async function style(name) {
  if (styles[name]) return styles[name];
  const j = JSON.parse(new TextDecoder().decode(await get(DIR + "voices/" + name + ".json")));
  const flat = a => Float32Array.from(a.flat(Infinity));
  styles[name] = { ttl: new ort.Tensor("float32", flat(j.style_ttl.data), j.style_ttl.dims), dp: new ort.Tensor("float32", flat(j.style_dp.data), j.style_dp.dims) };
  return styles[name];
}
// same text clean-up as the reference implementation, plus Swiss/French quotes and a few symbols children's texts use
function prep(text, lang) {
  let t = String(text).normalize("NFKD");
  t = t.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "");
  const R = { "–": "-", "‑": "-", "—": "-", "_": " ", "“": '"', "”": '"', "„": '"', "«": '"', "»": '"', "‹": "'", "›": "'", "‘": "'", "’": "'", "´": "'", "`": "'", "[": " ", "]": " ", "|": " ", "/": " ", "#": " ", "→": " ", "←": " " };
  for (const [k, v] of Object.entries(R)) t = t.split(k).join(v);
  t = t.replace(/[♥☆♡©\\]/g, "");
  t = t.replace(/ ,/g, ",").replace(/ \./g, ".").replace(/ !/g, "!").replace(/ \?/g, "?").replace(/ ;/g, ";").replace(/ :/g, ":").replace(/ '/g, "'");
  t = t.replace(/" +/g, '"').replace(/\s+/g, " ").trim();
  while (t.includes('""')) t = t.replace('""', '"');
  if (!/[.!?;:,'"')\]}…»]$/.test(t)) t += ".";
  return `<${lang}>` + t + `</${lang}>`;
}
function randn(n) { const o = new Float32Array(n); for (let i = 0; i < n; i += 2) { const u1 = Math.max(1e-10, Math.random()), u2 = Math.random(), r = Math.sqrt(-2 * Math.log(u1)); o[i] = r * Math.cos(2 * Math.PI * u2); if (i + 1 < n) o[i + 1] = r * Math.sin(2 * Math.PI * u2) } return o }
async function synth(text, lang, voice, speed) {
  await load(() => { });
  const t0 = Date.now(), r = await synthRaw(text, lang, voice, speed, stepsNow);
  // keep ahead of the reader: on a slow CPU use fewer flow steps (never below 5) so a sentence is ready before it is needed
  const rtf = (Date.now() - t0) / 1000 / Math.max(.5, r.audio.length / r.sr);
  if (engine === "wasm") { if (rtf > 1.25 && stepsNow > 5) stepsNow--; else if (rtf < .5 && stepsNow < STEPS) stepsNow++ }
  return r;
}
async function synthRaw(text, lang, voice, speed, steps) {
  const st = await style(voice);
  const p = prep(text, lang), ids = Array.from(p, ch => idx[ch.charCodeAt(0)] ?? 0), L = ids.length;
  const textIds = new ort.Tensor("int64", BigInt64Array.from(ids.map(BigInt)), [1, L]);
  const textMask = new ort.Tensor("float32", new Float32Array(L).fill(1), [1, 1, L]);
  const dp = await S.duration_predictor.run({ text_ids: textIds, style_dp: st.dp, text_mask: textMask });
  const dur = (await (dp.duration.getData ? dp.duration.getData() : dp.duration.data))[0] / (speed || 1);
  const te = await S.text_encoder.run({ text_ids: textIds, style_ttl: st.ttl, text_mask: textMask });
  const sr = cfg.ae.sample_rate, chunk = cfg.ae.base_chunk_size * cfg.ttl.chunk_compress_factor, ld = cfg.ttl.latent_dim * cfg.ttl.chunk_compress_factor;
  const wavLen = Math.floor(dur * sr), T = Math.floor((wavLen + chunk - 1) / chunk);
  let x = randn(ld * T);
  const lmask = new ort.Tensor("float32", new Float32Array(T).fill(1), [1, 1, T]);
  const tot = new ort.Tensor("float32", Float32Array.from([steps]), [1]);
  for (let s = 0; s < steps; s++) {
    const r = await S.vector_estimator.run({ noisy_latent: new ort.Tensor("float32", x, [1, ld, T]), text_emb: te.text_emb, style_ttl: st.ttl, text_mask: textMask, latent_mask: lmask, total_step: tot, current_step: new ort.Tensor("float32", Float32Array.from([s]), [1]) });
    x = Float32Array.from(await (r.denoised_latent.getData ? r.denoised_latent.getData() : r.denoised_latent.data)); post({ type: "tick" });
    // a sentence made ahead: between two steps the worker reads its messages, and steps aside when one is needed right now
    if (cur && cur.back) { await breath(); if (stopCur) throw STOP }
  }
  const v = await S.vocoder.run({ latent: new ort.Tensor("float32", x, [1, ld, T]) });
  let a = await (v.wav_tts.getData ? v.wav_tts.getData() : v.wav_tts.data); a = a.subarray(0, Math.min(a.length, wavLen + Math.floor(sr * .05)));
  // trim silence at the ends (the app controls the pauses), with a short fade so nothing clicks
  let s0 = 0, e0 = a.length; const th = .006; while (s0 < e0 && Math.abs(a[s0]) < th) s0++; while (e0 > s0 && Math.abs(a[e0 - 1]) < th) e0--;
  s0 = Math.max(0, s0 - Math.floor(sr * .03)); e0 = Math.min(a.length, e0 + Math.floor(sr * .08));
  const out = Float32Array.from(a.subarray(s0, e0)); const f = Math.min(400, out.length >> 2);
  for (let i = 0; i < f; i++) { out[i] *= i / f; out[out.length - 1 - i] *= i / f }
  // equal loudness for every sentence: speech RMS to about -20 dBFS, peaks kept below -1 dBFS
  let ss = 0, n = 0, pk = 0; for (let i = 0; i < out.length; i++) { const v = Math.abs(out[i]); if (v > pk) pk = v; if (v > .01) { ss += v * v; n++ } }
  if (n) { let g = .1 / Math.sqrt(ss / n); g = Math.min(g, .89 / (pk || 1), 4); for (let i = 0; i < out.length; i++) out[i] *= g }
  return { audio: out, sr };
}
// one job at a time; things asked for now go before warm-ups
// "back" jobs are sentences made ahead for the language course: the page keeps them (message "made"), the worker does not,
// and they give way at once to a sentence that has to be spoken now.
const breath = () => new Promise(r => setTimeout(r, 0)), STOP = { stop: true }; let stopCur = false;
const queue = []; let busy = false, seq = 0, cur = null; const done = new Map(); let doneBytes = 0;
const made = (j, r) => { const a = r.audio.slice(); self.postMessage({ type: "made", text: j.text, lang: j.lang, voice: j.voice, speed: j.speed, audio: a, sr: r.sr }, [a.buffer]) };
const keyOf = j => `${j.lang}|${j.voice}|${j.speed}|${j.text}`;
function remember(k, r) { done.set(k, r); doneBytes += r.audio.length * 4; while (doneBytes > 80e6 && done.size) { const f = done.keys().next().value; doneBytes -= done.get(f).audio.length * 4; done.delete(f) } }
async function pump() {
  if (busy) return; busy = true;
  while (queue.length) {
    // let new requests in first (session.run only yields microtasks – without this, a request would wait for the whole queue)
    await new Promise(r => setTimeout(r, 0));
    if (!queue.length) break;
    queue.sort((a, b) => (b.prio - a.prio) || (a.seq - b.seq));
    const j = queue.shift(), k = keyOf(j); cur = j; stopCur = false;
    try {
      let r = done.get(k);
      if (!r) { if (!S) await load((stage, g, t) => post({ type: "progress", stage, got: g, total: t })); r = await synth(j.text, j.lang, j.voice, j.speed); if (!j.back) remember(k, r) }
      for (const id of j.ids) post({ type: "audio", id, audio: r.audio, sr: r.sr });
      if (j.back) made(j, r);
      post({ type: "tick", steps: stepsNow });
    } catch (e) { if (e === STOP) queue.push(j); else for (const id of j.ids) post({ type: "error", id, message: String(e && e.message || e) }) }
    cur = null; stopCur = false;
  }
  busy = false;
}
self.onmessage = ev => {
  const m = ev.data || {};
  if (m.type === "synth" || m.type === "warm") {
    const speed = Math.round((m.speed || 1) * 100) / 100, prio = m.type === "synth" ? 2 : (m.prio || 0), voice = m.voice || "F1";
    for (const it of (m.items || [{ text: m.text, id: m.id }])) {
      const j = { text: String(it.text || "").trim(), lang: m.lang, voice, speed, prio, seq: seq++, ids: it.id == null ? [] : [it.id], back: !!m.back };
      if (!j.text) { if (it.id != null) post({ type: "audio", id: it.id, audio: new Float32Array(0), sr: 44100 }); continue }
      const k = keyOf(j), hit = done.get(k);
      if (hit) { for (const id of j.ids) post({ type: "audio", id, audio: hit.audio, sr: hit.sr }); if (j.back) made(j, hit); continue }
      // the sentence that is being computed right now (e.g. as a warm-up): just wait for it, do not queue it again
      if (cur && keyOf(cur) === k) { cur.ids.push(...j.ids); cur.prio = Math.max(cur.prio, prio); continue }
      // needed now, while a sentence is only being made ahead: that one steps aside and is taken up again afterwards
      if (cur && cur.back && !cur.ids.length && prio >= 2) stopCur = true;
      const q = queue.find(x => keyOf(x) === k); if (q) { q.prio = Math.max(q.prio, prio); q.ids.push(...j.ids); q.back = q.back || j.back; continue }
      queue.push(j);
    }
    pump();
  } else if (m.type === "dbg") { post({ type: "dbg", cur: cur && (cur.prio + ":" + cur.text), steps: stepsNow, engine, q: queue.map(x => x.prio + ":" + x.speed + ":" + x.text.slice(0, 40)), done: [...done.keys()].map(k => k.slice(0, 60)) }) } else if (m.type === "nogpu") { self.__noGPU = true } else if (m.type === "gpuwait") { self.__gpuWait = m.ms } else if (m.type === "load") load((stage, g, t) => post({ type: "progress", stage, got: g, total: t })).then(() => post({ type: "loaded" }), e => post({ type: "loaderror", message: String(e && e.message || e) }));
};

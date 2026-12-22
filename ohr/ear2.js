// PokeLearn-Ohr, second opinion. The quick ear (Vosk) decides within a quarter of a second, but it mixes up words that sound almost
// the same (führen/fühlen, Erde/Erbe). Before a reader is stopped, this stronger recogniser listens to the last seconds once more and
// says how much better the expected word fits than the word the quick ear wrote. Runs on the device, one short calculation per question.
// Model: Citrinet 512 (German) by NeonGecko, BSD-3-Clause, trained with NVIDIA NeMo; weights stored as int8.
const BASE = new URL("./", self.location.href).href, ORT = new URL("../voice/ort/", BASE).href;
let ort = null, S = null, P = null, loading = null;
const post = m => self.postMessage(m), SR = 16000, NF = 512, HOP = 160, NM = 80, BLANK = 1024;
async function file(name) {
  const url = BASE + name; let c = null; try { c = await caches.open("pokelearn-ear2-v1") } catch (e) { }
  if (c) { const hit = await c.match(url); if (hit) return hit.arrayBuffer() }
  const r = await fetch(url); if (!r.ok) throw new Error(name + " " + r.status); const b = await r.arrayBuffer();
  if (c) try { await c.put(url, new Response(b.slice(0))) } catch (e) { }
  return b;
}
function load() {
  return loading || (loading = (async () => {
    ort = await import(ORT + "ort.wasm.min.mjs"); ort.env.wasm.wasmPaths = ORT; ort.env.wasm.numThreads = 1; ort.env.wasm.proxy = false;
    P = new Map(JSON.parse(new TextDecoder().decode(await file("ear2-pieces.json"))).map(([p, s], i) => [p, [i, s]]));
    S = await ort.InferenceSession.create(new Uint8Array(await file("ear2.onnx")), { executionProviders: ["wasm"], graphOptimizationLevel: "disabled", enableCpuMemArena: false, enableMemPattern: false });
    await logp(new Float32Array(SR));   // the first run is slow; it is done here, not at the first question
  })().catch(e => { loading = null; throw e }));
}
// --- the sound as the model wants it: 80 mel bands, each evened out over the stretch
const WIN = new Float32Array(NF); for (let i = 0; i < 400; i++) WIN[56 + i] = .5 - .5 * Math.cos(2 * Math.PI * i / 399);
const MEL = (() => {   // Slaney scale and norm
  const m2h = m => m < 15 ? m * 200 / 3 : 1000 * Math.exp((m - 15) * Math.log(6.4) / 27), h2m = f => f < 1000 ? f * 3 / 200 : 15 + Math.log(f / 1000) * 27 / Math.log(6.4);
  const top = h2m(SR / 2), fr = Array.from({ length: NM + 2 }, (_, i) => m2h(top * i / (NM + 1))), out = [];
  for (let b = 0; b < NM; b++) { const w = []; let from = -1; for (let k = 0; k <= NF / 2; k++) { const f = k * SR / NF, v = Math.min((f - fr[b]) / (fr[b + 1] - fr[b]), (fr[b + 2] - f) / (fr[b + 2] - fr[b + 1])); if (v > 0) { if (from < 0) from = k; w.push(v * 2 / (fr[b + 2] - fr[b])) } } out.push([Math.max(0, from), w]) }
  return out;
})();
const REV = new Uint16Array(NF), COS = new Float64Array(NF / 2), SIN = new Float64Array(NF / 2);
for (let i = 0; i < NF; i++) { let r = 0; for (let b = 0; b < 9; b++) if (i & (1 << b)) r |= 256 >> b; REV[i] = r } for (let i = 0; i < NF / 2; i++) { COS[i] = Math.cos(2 * Math.PI * i / NF); SIN[i] = -Math.sin(2 * Math.PI * i / NF) }
function mel(x) {
  const n = x.length, y = new Float32Array(n + NF); y[NF / 2] = x[0]; for (let i = 1; i < n; i++) y[NF / 2 + i] = x[i] - .97 * x[i - 1];
  const T = 1 + Math.floor(n / HOP), out = new Float32Array(NM * T), re = new Float64Array(NF), im = new Float64Array(NF), pw = new Float64Array(NF / 2 + 1);
  for (let t = 0; t < T; t++) {
    for (let i = 0; i < NF; i++) { re[REV[i]] = (y[t * HOP + i] || 0) * WIN[i]; im[i] = 0 }
    for (let s = 2; s <= NF; s <<= 1) { const h = s >> 1, st = NF / s; for (let a = 0; a < NF; a += s) for (let k = 0; k < h; k++) { const c = COS[k * st], d = SIN[k * st], p = a + k, q = p + h, u = re[q] * c - im[q] * d, v = re[q] * d + im[q] * c; re[q] = re[p] - u; im[q] = im[p] - v; re[p] += u; im[p] += v } }
    for (let k = 0; k <= NF / 2; k++) pw[k] = re[k] * re[k] + im[k] * im[k];
    for (let b = 0; b < NM; b++) { const [f, w] = MEL[b]; let s = 0; for (let k = 0; k < w.length; k++) s += w[k] * pw[f + k]; out[b * T + t] = Math.log(s + 5.9604644775390625e-8) }
  }
  for (let b = 0; b < NM; b++) { let m = 0, v = 0; const o = b * T; for (let t = 0; t < T; t++) m += out[o + t]; m /= T; for (let t = 0; t < T; t++) v += (out[o + t] - m) ** 2; const s = Math.sqrt(v / Math.max(1, T - 1)) + 1e-5; for (let t = 0; t < T; t++) out[o + t] = (out[o + t] - m) / s }
  return [out, T];
}
async function logp(x) {
  const [f, T] = mel(x), r = await S.run({ audio_signal: new ort.Tensor("float32", f, [1, NM, T]), length: new ort.Tensor("int64", BigInt64Array.from([BigInt(T)]), [1]) }), o = r.logprobs || r[S.outputNames[0]];
  return { d: o.data, T: o.dims[1], V: o.dims[2] };
}
// --- spelling in word pieces (byte-pair merges, best score first)
function pieces(text) {
  const out = []; for (const w of text.split(" ")) { if (!w) continue; let a = ["▁", ...w]; for (; ;) { let bi = -1, bs = -1e9; for (let i = 0; i + 1 < a.length; i++) { const h = P.get(a[i] + a[i + 1]); if (h && h[1] > bs) { bs = h[1]; bi = i } } if (bi < 0) break; a.splice(bi, 2, a[bi] + a[bi + 1]) } for (const p of a) { const h = P.get(p); if (!h || !h[0]) return null; out.push(h[0]) } }
  return out.length ? out : null;
}
// how well a word fits somewhere in the stretch: best path, every frame measured against its best piece, beginning and end free
function fit(L, tok) {
  const y = [BLANK]; for (const t of tok) y.push(t, BLANK); const n = y.length; let d = new Float64Array(n).fill(-1e9), best = -1e9;
  for (let t = 0; t < L.T; t++) {
    const o = t * L.V; let mx = -1e9; for (let v = 0; v < L.V; v++) if (L.d[o + v] > mx) mx = L.d[o + v]; const e = new Float64Array(n);
    for (let s = 0; s < n; s++) { let b = d[s]; if (s > 0 && d[s - 1] > b) b = d[s - 1]; if (s > 1 && y[s] !== BLANK && y[s] !== y[s - 2] && d[s - 2] > b) b = d[s - 2]; if (s < 2 && b < 0) b = 0; e[s] = b + L.d[o + y[s]] - mx }
    d = e; best = Math.max(best, d[n - 1], d[n - 2]);
  }
  return best;
}
const spell = w => [...new Set([w, w.replace(/ss/g, "ß")])];
function score(L, prev, w) { let b = null; for (const s of spell(w)) { const t = pieces((prev ? prev + " " : "") + s); if (t) { const v = fit(L, t); if (b === null || v > b) b = v } } return b }
let chain = Promise.resolve();
self.onmessage = ev => {
  const m = ev.data || {};
  if (m.type === "load") load().then(() => post({ type: "ready" }), e => post({ type: "error", message: String(e && e.message || e) }));
  else if (m.type === "ask") chain = chain.then(async () => {
    const t0 = performance.now(); try { await load(); const L = await logp(m.pcm), prev = String(m.prev || "").toLowerCase(), a = score(L, prev, m.want), b = m.heard.reduce((x, h) => { const v = score(L, prev, h); return v !== null && (x === null || v > x) ? v : x }, null); post({ type: "answer", id: m.id, llr: a === null || b === null ? null : a - b, fit: a, ms: Math.round(performance.now() - t0) }) }
    catch (e) { post({ type: "answer", id: m.id, llr: null, ms: 0, err: String(e && e.message || e) }) }
  });
};

// PokeLearn: listening on the device. One strong recogniser per language (German, French, Portuguese, English), used for
//  · the language course: what the learner says is written down here, not by the phone's own recogniser – the same on every device,
//    also when the app is opened from the home screen, and nothing is lost between two sentences
//  · reading aloud: a second opinion before the reader is stopped (ohr/README.md)
// Models: NVIDIA FastConformer Hybrid Large (CTC branch), CC BY 4.0, 115 million weights, stored with 4 bits (75 MB per language,
// tools/ohr/make_hear.py). The sound never leaves the device. One language is held at a time.
const BASE = new URL("./", self.location.href).href, ORT = new URL("../voice/ort/", BASE).href;
let ort = null, S = null, V = null, R = null, uni = false, lang = "", loading = null;
const post = m => self.postMessage(m), SR = 16000, NF = 512, HOP = 160, NM = 80, FR = .08;
async function file(name, prog) {
  const url = BASE + "hear/" + name; let c = null; try { c = await caches.open("pokelearn-hear-v1") } catch (e) { }
  if (c) { const hit = await c.match(url); if (hit) return new Uint8Array(await hit.arrayBuffer()) }
  const r = await fetch(url); if (!r.ok) throw new Error(name + " " + r.status);
  const total = +r.headers.get("content-length") || 0; if (!total || !prog || !r.body) { const b = new Uint8Array(await r.arrayBuffer()); if (c) try { await c.put(url, new Response(b)) } catch (e) { } return b }
  let got = 0, last = 0; const parts = [], rd = r.body.getReader(); for (; ;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length; if (got - last > 1e6) { last = got; prog(got) } }
  const b = new Uint8Array(got); let o = 0; for (const p of parts) { b.set(p, o); o += p.length } if (c) try { await c.put(url, new Response(b)) } catch (e) { } return b;
}
function load(l) {
  if (loading && lang === l) return loading; lang = l; const old = S; S = null;
  return loading = (async () => {
    if (old) try { await old.release() } catch (e) { }
    if (!ort) { ort = await import(ORT + "ort.wasm.min.mjs"); ort.env.wasm.wasmPaths = ORT; ort.env.wasm.numThreads = 1; ort.env.wasm.proxy = false }
    const j = JSON.parse(new TextDecoder().decode(await file(l + ".json"))); V = j.v; uni = j.uni; R = new Map(V.map((p, i) => [p, i]));
    const graph = await file(l + ".onnx"), bin = await file(l + ".bin", n => post({ type: "progress", lang: l, got: n, all: j.size }));
    // the weights are handed over as a separate file: they are copied once instead of three times (200 MB instead of 300 MB in memory)
    S = await ort.InferenceSession.create(graph, { executionProviders: ["wasm"], graphOptimizationLevel: "disabled", enableCpuMemArena: false, enableMemPattern: false, externalData: [{ path: l + ".bin", data: bin }] });
    await logp(new Float32Array(SR));   // the first run is slow; it is done here, not when somebody speaks
  })().catch(e => { loading = null; S = null; throw e });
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
  const [f, T] = mel(x), r = await S.run({ audio_signal: new ort.Tensor("float32", f, [1, NM, T]), length: new ort.Tensor("int64", BigInt64Array.from([BigInt(T)]), [1]) }), o = r[S.outputNames[0]];
  const d = o.data, n = o.dims[1], v = o.dims[2], top = new Float32Array(n), arg = new Int32Array(n);
  for (let t = 0; t < n; t++) { let m = -1e9, a = 0; for (let k = 0; k < v; k++) { const y = d[t * v + k]; if (y > m) { m = y; a = k } } top[t] = m; arg[t] = a }
  return { d, T: n, V: v, blank: v - 1, top, arg };
}
// --- spelling in word pieces. Portuguese: merges, lowest piece number first; the others: the most likely split (pieces are sorted by frequency)
const PC = new Map();
function pieces(w) {
  let o = PC.get(w); if (o !== undefined) return o; const s = "\u2581" + w; o = null;
  if (!uni) { const a = [...s]; for (; ;) { let bi = -1, bs = 1e9; for (let i = 0; i + 1 < a.length; i++) { const h = R.get(a[i] + a[i + 1]); if (h !== undefined && h < bs) { bs = h; bi = i } } if (bi < 0) break; a.splice(bi, 2, a[bi] + a[bi + 1]) } o = a.map(p => R.get(p)) }
  else { const n = s.length, B = new Float64Array(n + 1).fill(-1e9), P = new Int32Array(n + 1).fill(-1); B[0] = 0; for (let i = 1; i <= n; i++) for (let j = Math.max(0, i - 14); j < i; j++) { const r = R.get(s.slice(j, i)); if (r !== undefined) { const q = B[j] - Math.log(r + 3) - 2; if (q > B[i]) { B[i] = q; P[i] = j } } } o = []; for (let i = n; i > 0; i = P[i]) { if (P[i] < 0) { o = null; break } o.unshift(R.get(s.slice(P[i], i))) } }
  if (o && (!o.length || o.some(x => x === undefined || x === 0))) o = null; if (PC.size > 4000) PC.clear(); PC.set(w, o); return o;
}
// how well a row of pieces fits into the frames a…b: best path, every frame measured against its best piece. free: beginning and end may lie anywhere
function fit(L, tok, a, b, free) {
  a = a || 0; b = b === undefined ? L.T : b; const y = [L.blank]; for (const t of tok) y.push(t, L.blank); const n = y.length; let d = new Float64Array(n).fill(-1e9), e = new Float64Array(n), best = -1e9; if (!free) d[0] = 0;
  for (let t = a; t < b; t++) {
    const o = t * L.V, mx = L.top[t];
    for (let s = 0; s < n; s++) { let q = d[s]; if (s > 0 && d[s - 1] > q) q = d[s - 1]; if (s > 1 && y[s] !== L.blank && y[s] !== y[s - 2] && d[s - 2] > q) q = d[s - 2]; if (free ? s < 2 && q < 0 : t === a && s < 2 && q < 0) q = 0; e[s] = q + L.d[o + y[s]] - mx }
    if (!free && t === a) for (let s = 2; s < n; s++) e[s] = -1e9;
    const z = d; d = e; e = z; if (free) best = Math.max(best, d[n - 1], n > 1 ? d[n - 2] : -1e9);
  }
  return free ? best : Math.max(d[n - 1], n > 1 ? d[n - 2] : -1e9);
}
const cap = w => w ? w[0].toUpperCase() + w.slice(1) : w;
const spell = w => { const s = new Set([w, cap(w)]); if (lang === "de" && /ss/.test(w)) for (const x of [...s]) s.add(x.replace(/ss/g, "\u00df")); return [...s] };
// the best way to write these words (each may begin with a capital letter)
function seqs(ws) { let o = [[]]; for (const w of ws) { const c = (Array.isArray(w) ? w : spell(w)).map(pieces).filter(Boolean); if (!c.length) return []; const n = []; for (const a of o) for (const k of c) n.push(a.concat(k)); o = n.slice(0, 24) } return o }
function score(L, ws, a, b, free) { let m = null; for (const s of seqs(ws.filter(w => w && w.length))) { const v = fit(L, s, a, b, free); if (m === null || v > m) m = v } return m }
// --- what was said: words with their place in the sound
const bare = w => w.toLowerCase().normalize("NFC").replace(/\u00df/g, "ss").replace(/[\u2019`\u00b4]/g, "'").replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
// (a full stop is often written far into the silence: it is not a sound and does not move the end of the word)
const snd = s => /[\p{L}\p{N}]/u.test(s);
function heard(L) {
  const W = []; let p = -1; for (let t = 0; t < L.T; t++) { const x = L.arg[t]; if (x !== p && x !== L.blank && x < V.length && x) { const s = V[x]; if (s[0] === "\u2581" || !W.length) W.push({ w: s.replace("\u2581", ""), a: t, b: t }); else { const q = W[W.length - 1]; q.w += s; if (snd(s)) q.b = t } } else if (x === p && x && x < V.length && W.length && snd(V[x])) W[W.length - 1].b = t; p = x }
  // punctuation is a piece of its own: it goes to the word before
  const O = []; for (const x of W) { if (!bare(x.w)) { if (O.length && x.w) O[O.length - 1].p = (O[O.length - 1].p || "") + x.w; continue } O.push(x) } return O;
}
const dist = (a, b) => { const d = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { let p = d[0]; d[0] = i; for (let j = 1; j <= b.length; j++) { const q = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] !== b[j - 1])); p = q } } return d[b.length] };
// The learner repeats a known sentence or answers a known question. Where the recogniser wrote something else than expected, the sound is
// asked again: does the expected word fit (almost) as well? A foreign accent then no longer turns a right word into a wrong one, while a
// word that was really different stays different. tol: how much worse it may fit.
function towards(L, W, exp, tol) {
  const E = exp.map(bare).filter(Boolean), H = W.map(x => bare(x.w)), n = E.length, m = H.length; if (!n || !m) return W;
  const D = Array.from({ length: n + 1 }, () => new Float32Array(m + 1)); for (let i = 0; i <= n; i++)for (let j = 0; j <= m; j++) { if (!i && !j) continue; let v = 1e9; if (i) v = D[i - 1][j] + 1; if (j) v = Math.min(v, D[i][j - 1] + 1); if (i && j) v = Math.min(v, D[i - 1][j - 1] + (E[i - 1] === H[j - 1] ? 0 : 1.05 * dist(E[i - 1], H[j - 1]) / Math.max(E[i - 1].length, H[j - 1].length) + .3)); D[i][j] = v }
  const al = []; let i = n, j = m; while (i || j) { const c = D[i][j]; if (i && j) { const s = E[i - 1] === H[j - 1] ? 0 : 1.05 * dist(E[i - 1], H[j - 1]) / Math.max(E[i - 1].length, H[j - 1].length) + .3; if (Math.abs(c - D[i - 1][j - 1] - s) < 1e-3) { al.unshift([--i, --j]); continue } } if (i && Math.abs(c - D[i - 1][j] - 1) < 1e-3) al.unshift([--i, -1]); else al.unshift([-1, --j]) }
  // stretches that differ, each between two words that agree
  const out = []; for (let k = 0; k < al.length;) {
    const [e, h] = al[k]; if (e >= 0 && h >= 0 && E[e] === H[h]) { out.push(W[h]); k++; continue }
    let q = k; while (q < al.length && !(al[q][0] >= 0 && al[q][1] >= 0 && E[al[q][0]] === H[al[q][1]])) q++;
    const es = al.slice(k, q).map(x => x[0]).filter(x => x >= 0), hs = al.slice(k, q).map(x => x[1]).filter(x => x >= 0), prev = out[out.length - 1], next = q < al.length ? W[al[q][1]] : null;
    const keep = hs.map(x => W[x]); let took = false;
    if (es.length && es.length <= 6 && hs.length <= 7) {
      const a = Math.max(0, prev ? prev.a - 1 : hs.length ? W[hs[0]].a - 6 : 0), b = Math.min(L.T, next ? next.b + 2 : hs.length ? W[hs[hs.length - 1]].b + 6 : L.T), P0 = prev ? [[prev.w]] : [], N0 = next ? [[next.w]] : [];
      const s1 = score(L, [...P0, ...es.map(x => E[x]), ...N0], a, b), s0 = score(L, [...P0, ...keep.map(x => [bare(x.w), x.w]), ...N0], a, b);
      // «a Ana», «de Espanha»: two equal vowels are spoken as one, everybody does that
      const melt = es.length === 1 && !hs.length && E[es[0]].length <= 2 && ((next && bare(next.w)[0] === E[es[0]].slice(-1)) || (prev && bare(prev.w).slice(-1) === E[es[0]][0]));
      if (s1 !== null && s0 !== null && (melt ? s1 - s0 > -12 : s1 - s0 > -tol * Math.max(1, Math.min(2, es.length * .7)))) { const A = hs.length ? W[hs[0]].a : prev ? prev.b : a, B = hs.length ? W[hs[hs.length - 1]].b : A; es.forEach((x, z) => out.push({ w: E[x], a: Math.round(A + (B - A) * z / es.length), b: Math.round(A + (B - A) * (z + 1) / es.length), fix: 1 })); took = true }
    }
    if (!took) out.push(...keep); k = q;
  }
  return out;
}
// free speech: a word that is not a word of the lesson but sounds almost like one is asked again in the same way
function known(L, W, voc, tol) {
  const K = new Set(voc.map(bare).filter(w => w.length >= 3)); if (!K.size) return W;
  return W.map((x, i) => { const h = bare(x.w); if (h.length < 3 || K.has(h)) return x; let best = null; for (const k of K) { if (Math.abs(k.length - h.length) > 2) continue; const d = dist(k, h) / Math.max(k.length, h.length); if (d <= .4 && (!best || d < best[1])) best = [k, d] }
    if (!best) return x; const p = W[i - 1], n = W[i + 1], a = Math.max(0, p ? p.a - 1 : x.a - 6), b = Math.min(L.T, n ? n.b + 2 : x.b + 6), P0 = p ? [[p.w]] : [], N0 = n ? [[n.w]] : [], s1 = score(L, [...P0, best[0], ...N0], a, b), s0 = score(L, [...P0, [h, x.w], ...N0], a, b);
    return s1 !== null && s0 !== null && s1 - s0 > -tol ? Object.assign({}, x, { w: /^\p{Lu}/u.test(x.w) ? cap(best[0]) : best[0], fix: 1 }) : x });
}
const say = W => W.map(x => x.w + (x.p || "")).join(" ").replace(/\s+([,.?!])/g, "$1");
let chain = Promise.resolve();
self.onmessage = ev => {
  const m = ev.data || {};
  if (m.type === "load") load(m.lang).then(() => post({ type: "ready", lang: m.lang }), e => post({ type: "error", lang: m.lang, message: String(e && e.message || e) }));
  else if (m.type === "ask") chain = chain.then(async () => {
    const t0 = performance.now(); try { await load(m.lang); const L = await logp(m.pcm), pv = m.prev ? [String(m.prev).toLowerCase()] : [], f = w => score(L, [...pv, w], 0, L.T, true), a = f(m.want), b = m.heard.reduce((x, h) => { const v = f(h); return v !== null && (x === null || v > x) ? v : x }, null); post({ type: "answer", id: m.id, llr: a === null || b === null ? null : a - b, fit: a, ms: Math.round(performance.now() - t0) }) }
    catch (e) { post({ type: "answer", id: m.id, llr: null, ms: 0, err: String(e && e.message || e) }) }
  });
  else if (m.type === "text") chain = chain.then(async () => {
    const t0 = performance.now(); try { await load(m.lang); const L = await logp(m.pcm); let W = heard(L); const raw = say(W); if (m.expect && m.expect.length) { let bw = null, bn = -1; for (const e of m.expect) { const ws = e.split(/\s+/), w = towards(L, W, ws, m.tol === undefined ? 4 : m.tol), h = new Set(w.map(x => bare(x.w))), n = ws.filter(x => h.has(bare(x))).length / Math.max(ws.length, w.length); if (n > bn) { bn = n; bw = w } } W = bw || W } else if (m.vocab && m.final) W = known(L, W, m.vocab, 2);
      post({ type: "answer", id: m.id, text: say(W), raw, words: W.map(x => [x.w, x.a * FR, x.b * FR, x.fix || 0]), end: W.length ? W[W.length - 1].b * FR : -1, dur: m.pcm.length / SR, ms: Math.round(performance.now() - t0) }) }
    catch (e) { post({ type: "answer", id: m.id, text: "", raw: "", words: [], end: -1, err: String(e && e.message || e), ms: 0 }) }
  });
};

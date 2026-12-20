// sound and text → when which mouth shape is due (shared by every way of drawing the face)
import { visemesOf, VOWELS } from './visemes.js';

export const VIS = ['Sil', 'PP', 'FF', 'TH', 'DD', 'KK', 'CH', 'SS', 'nn', 'RR', 'aa', 'E', 'I', 'O', 'U'];
export const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
export const ease = x => x * x * (3 - 2 * x);
export const lerpTau = (cur, target, dt, tau) => cur + (target - cur) * (1 - Math.exp(-dt / tau));
export const rnd = (a, b) => a + Math.random() * (b - a);
// smooth pseudo-random motion: a few slow sines with unrelated periods
export const wob = (t, s) => (Math.sin(t * 0.83 + s) + Math.sin(t * 0.37 + s * 2.3) * 0.7 + Math.sin(t * 1.71 + s * 0.6) * 0.35) / 2.05;

/* ---- sound → loudness curve and pauses ---- */
export function envelope(pcm, sr) {
  const hop = Math.max(1, Math.round(sr / 100)), n = Math.floor(pcm.length / hop), e = new Float32Array(n);
  let peak = 0;
  for (let i = 0; i < n; i++) { let s = 0; const o = i * hop; for (let k = 0; k < hop; k++) { const v = pcm[o + k]; s += v * v } e[i] = Math.sqrt(s / hop); if (e[i] > peak) peak = e[i] }
  // light smoothing (30 ms) so single frames do not make the jaw flutter
  const sm = new Float32Array(n); for (let i = 0; i < n; i++) sm[i] = (e[Math.max(0, i - 1)] + e[i] * 2 + e[Math.min(n - 1, i + 1)]) / 4;
  const sorted = Float32Array.from(sm).sort(), ref = sorted[Math.floor(n * 0.9)] || peak || 1e-3, thr = Math.max(ref * 0.09, 0.004);
  // speech intervals: louder than the threshold; gaps shorter than 110 ms belong to the word (closures of p, t, k)
  const segs = []; let a = -1, gap = 0;
  for (let i = 0; i < n; i++) { if (sm[i] > thr) { if (a < 0) a = i; gap = 0 } else if (a >= 0) { if (++gap > 11) { segs.push([a, i - gap + 1]); a = -1; gap = 0 } } }
  if (a >= 0) segs.push([a, n - gap]);
  return { env: sm, ref, thr, segs: segs.filter(s => s[1] - s[0] >= 4).map(s => [s[0] / 100, s[1] / 100]), dur: pcm.length / sr };
}

/* ---- text + sound → timed mouth shapes ---- */
export function lipTrack(text, lang, pcm, sr) {
  const A = envelope(pcm, sr), groups = visemesOf(text, lang);    // groups: phrases between punctuation, each a list of {v, d}
  const ev = [], segs = A.segs.length ? A.segs : [[0, A.dur]];
  const place = (items, t0, t1) => { const tot = items.reduce((s, x) => s + x.d, 0) || 1; let t = t0; for (const x of items) { const d = (t1 - t0) * x.d / tot; ev.push({ v: x.v, a: t, b: t + d }); t += d } };
  const G = groups.filter(g => g.length);
  if (G.length === segs.length) G.forEach((g, i) => place(g, segs[i][0], segs[i][1]));
  else {   // different number of pauses in text and sound: spread all sounds over the spoken time, in order
    const all = G.flat(), tot = all.reduce((s, x) => s + x.d, 0) || 1, speech = segs.reduce((s, x) => s + x[1] - x[0], 0);
    let si = 0, used = 0, t = segs[0][0];
    for (const x of all) { let d = speech * x.d / tot;
      while (d > 1e-6 && si < segs.length) { const left = segs[si][1] - t; if (d <= left + 1e-6) { ev.push({ v: x.v, a: t, b: t + d }); t += d; d = 0 } else { if (left > 0.015) ev.push({ v: x.v, a: t, b: segs[si][1] }); d -= Math.max(0, left); si++; if (si < segs.length) t = segs[si][0] } } }
  }
  return { ev, env: A.env, ref: A.ref, thr: A.thr, dur: A.dur, segs };
}

export { visemesOf, VOWELS };

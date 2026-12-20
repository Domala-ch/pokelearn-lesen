// PokeLearn-Tutorin «Lena»: a photoreal face that really talks.
// The portrait is a synthetic photo (nobody who exists). A neural face model (LivePortrait) rendered her mouth in a grid of
// shapes – how far open × rounded … spread – and her eyes closed, glancing, with raised brows. Here those pictures are
// blended live: the mouth follows the spoken text and the real sound, the eyes blink and move, the whole picture breathes.
import { VIS, VOWELS, clamp, ease, lerpTau, rnd, wob, envelope, lipTrack, visemesOf } from './track.js';
export { envelope, lipTrack, VIS, visemesOf };

// every speech sound as a place in the mouth grid: [how far open 0…1, shape −1 rounded … +1 spread]
const MO = { Sil: [0, 0], PP: [0, 0], FF: [0.12, 0.25], TH: [0.2, 0.1], DD: [0.22, 0.2], KK: [0.3, 0.1], CH: [0.25, -0.6], SS: [0.12, 0.55], nn: [0.18, 0.15], RR: [0.25, -0.35], aa: [1, 0], E: [0.6, 0.55], I: [0.32, 0.9], O: [0.6, -0.85], U: [0.28, -1] };
const loadImg = url => new Promise((res, rej) => { const i = new Image(); i.decoding = 'async'; i.onload = () => res(i); i.onerror = () => rej(new Error('image ' + url)); i.src = url });
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c };

export class TutorFace {
  constructor(canvas, opts = {}) {
    this.canvas = canvas; this.opts = opts; this.ready = false; this.disposed = false; this.paused = false;
    this.w = {};                           // what the face is doing right now (for checks): v_<sound>, open, shape, blink
    this.state = 'idle';                   // idle | listening | thinking | speaking
    this.smile = 0.36; this.brow = 0; this.browT = 0; this.joy = 0;
    this.track = null; this.clockFn = null; this.vis = {}; VIS.forEach(v => this.vis[v] = 0);
    this.o = 0; this.s = 0;
    this.t = 0; this.last = 0; this.nextBlink = 1.4; this.blinkT = -1; this.blinkDur = 0.16; this.dbl = false;
    this.gaze = 0; this.gazeT = 0; this.gazeKind = 'left'; this.nextGaze = 2.5;
    this.head = { x: 0, y: 0, z: 0 }; this.nodT = -1; this.nodAmp = 0; this.energy = 0; this.lastPeak = 0;
  }
  async load(url, onProgress) {
    const base = url.replace(/[^/]*$/, ''), v = (url.match(/\?.*$/) || [''])[0];
    const meta = this.meta = await (await fetch(base + 'face.json' + v)).json();
    const [b, m, e, mm, em] = await Promise.all(['base.jpg', 'mouth.jpg', 'eyes.jpg', 'mouth_mask.png', 'eyes_mask.png'].map(f => loadImg(base + f + v)));
    this.base = b; this.mouthA = m; this.eyesA = e; this.mmask = mm; this.emask = em;
    this.ctx = this.canvas.getContext('2d');
    const M = meta.mouth, E = meta.eyes; this.mc = mk(M.w, M.h); this.mc2 = mk(M.w, M.h); this.ec = mk(E.w, E.h);
    this.ready = true; this.resize(); this.last = performance.now();
    if (!this.opts.noLoop) { const loop = now => { if (this.disposed) return; this.raf = requestAnimationFrame(loop); if (!this.paused) this.frame(now) }; this.raf = requestAnimationFrame(loop) }
    return this;
  }
  // the picture always fills its frame without being stretched: it is scaled evenly and cut at the edges, the face stays in view
  resize() {
    if (!this.ready) return; const el = this.canvas, dpr = Math.min(window.devicePixelRatio || 1, 2.5), W = Math.max(2, Math.round((el.clientWidth || 300) * dpr)), H = Math.max(2, Math.round((el.clientHeight || 300) * dpr));
    if (el.width !== W || el.height !== H) { el.width = W; el.height = H }
    // from a little inside the hair down to the neck, the lips well above the place where the subtitles stand
    const m = this.meta, margin = 6 * dpr, cover = Math.max((W + 2 * margin) / m.w, (H + 2 * margin) / m.h), k = Math.max(cover, H / m.headH);
    const x = clamp(W / 2 - m.focus[0] * k, W + margin - m.w * k, -margin), y = clamp((H - m.headH * k) / 2 - m.top * k, H + margin - m.h * k, -margin);
    this.fit = { k, x, y, W, H }; this.draw();
  }
  /* ---- what the tutor is doing ---- */
  setState(s) { this.state = s; if (s === 'thinking') { this.gazeKind = 'away'; this.gazeT = 1; this.nextGaze = this.t + 1.6 } else if (s !== 'speaking') { this.gazeT = 0 } }
  react(kind) {
    if (kind === 'praise') { this.joy = 1; this.nodT = this.t; this.nodAmp = 1 }
    else if (kind === 'nod') { this.nodT = this.t; this.nodAmp = 0.8 }
    else if (kind === 'oops') { this.browT = 0.5; this.joy = 0.2; setTimeout(() => { this.browT = 0 }, 900) }
  }
  /* ---- speaking: track from lipTrack(); clock() gives the position in the sound in seconds (negative before it starts) ---- */
  speak(track, clock) { this.track = track; this.clockFn = clock; this.state = 'speaking'; this.lastPeak = 0 }
  stopSpeaking() { this.track = null; this.clockFn = null; if (this.state === 'speaking') this.state = 'idle' }
  _mouth(dt) {
    const tr = this.track, tgt = {}; VIS.forEach(v => tgt[v] = 0); let speaking = false;
    if (tr && this.clockFn) {
      const t = this.clockFn();
      if (t > tr.dur + 0.25) { this.stopSpeaking() }
      else if (t >= -0.05) {
        const look = t + 0.035;   // the lips are a little ahead of the sound, as in real speech
        const fi = clamp(Math.round(look * 100), 0, tr.env.length - 1), e = tr.env[fi] || 0;
        const g = clamp((e - tr.thr) / (tr.ref - tr.thr + 1e-6), 0, 1.25), gate = clamp((e - tr.thr * 0.6) / (tr.thr * 1.2 + 1e-6), 0, 1);
        this.energy = g; speaking = gate > 0.05;
        const R = 0.045;          // neighbouring sounds blend into each other (co-articulation)
        for (const x of tr.ev) {
          if (x.b < look - 0.1 || x.a > look + 0.1) continue;
          let wgt = 0; if (look >= x.a && look <= x.b) wgt = 1; else if (look < x.a) wgt = clamp(1 - (x.a - look) / R, 0, 1); else wgt = clamp(1 - (look - x.b) / R, 0, 1);
          wgt = ease(wgt); if (wgt <= 0) continue;
          const vow = VOWELS.has(x.v), k = vow ? (0.42 + 0.58 * Math.pow(g, 0.7)) : (x.v === 'PP' ? 1 : 0.85);
          tgt[x.v] = Math.max(tgt[x.v], wgt * k * (x.v === 'PP' ? 1 : Math.max(gate, 0.25)));
        }
        // a loud moment the text has no sound for still opens the mouth a little (never a frozen face while she is heard)
        const sum = VIS.reduce((s, v) => s + tgt[v], 0); if (gate > 0.4 && sum < 0.25) tgt.aa = Math.max(tgt.aa, 0.3 * g);
        // stressed syllables: a small nod, sometimes lifted brows
        if (g > 0.95 && this.t - this.lastPeak > 0.9 && Math.random() < 0.5) { this.lastPeak = this.t; this.nodT = this.t; this.nodAmp = 0.35; if (Math.random() < 0.4) { this.browT = 0.4; setTimeout(() => { this.browT = 0 }, 380) } }
      }
    }
    // fast towards a new shape (lips are quick), a little slower back
    for (const v of VIS) { const c = this.vis[v], tg = tgt[v]; this.vis[v] = lerpTau(c, tg, dt, tg > c ? (v === 'PP' ? 0.018 : 0.032) : 0.05) }
    // the sounds that are active together give one place in the mouth grid; p/b/m closes the lips whatever else is near
    let tot = 0, o = 0, s = 0; for (const v of VIS) { if (v === 'Sil') continue; const x = this.vis[v]; tot += x; o += x * MO[v][0]; s += x * MO[v][1]; this.w['v_' + v] = x }
    const nrm = Math.max(1, tot), pp = this.vis.PP; this.o = clamp(o / nrm * (1 - pp * 0.9), 0, 1); this.s = clamp(s / nrm, -1, 1);
    this.w.open = this.o; this.w.shape = this.s; this.w.jawOpen = this.o;
    return speaking;
  }
  frame(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - this.last) / 1000)); this.last = now; this.t += dt; const t = this.t;
    const speaking = this._mouth(dt);
    // ---- blinking: every 2.5–5.5 s, sometimes twice ----
    if (this.blinkT < 0 && t > this.nextBlink) { this.blinkT = t; this.blinkDur = rnd(0.13, 0.19); this.dbl = Math.random() < 0.14 }
    let bl = 0;
    if (this.blinkT >= 0) { const x = (t - this.blinkT) / this.blinkDur; if (x >= 1) { this.blinkT = -1; this.nextBlink = this.dbl ? t + 0.18 : t + (this.state === 'thinking' ? rnd(1.5, 3.2) : rnd(2.4, 5.4)); this.dbl = false } else bl = x < 0.38 ? ease(x / 0.38) : ease(1 - (x - 0.38) / 0.62) }
    this.bl = bl; this.w.blink = bl;
    // ---- eyes: on the learner; now and then a short glance aside; a look away while thinking ----
    if (t > this.nextGaze) {
      if (this.state === 'thinking') { this.gazeKind = 'away'; this.gazeT = 1; this.nextGaze = t + rnd(1.2, 2.2) }
      else if (this.gazeT > 0) { this.gazeT = 0; this.nextGaze = t + rnd(3.5, 8) }
      else if (this.state !== 'listening' && Math.random() < 0.5) { this.gazeKind = Math.random() < 0.5 ? 'left' : 'right'; this.gazeT = 1; this.nextGaze = t + rnd(0.45, 0.9) }
      else this.nextGaze = t + rnd(2.5, 6);
    }
    this.gaze = lerpTau(this.gaze, this.gazeT, dt, 0.03);
    // ---- face: friendly at rest, brighter after praise, attentive while listening ----
    this.joy = lerpTau(this.joy, 0, dt, 1.6);
    const smileT = (this.state === 'listening' ? 0.44 : this.state === 'thinking' ? 0.2 : speaking ? 0.22 : 0.36) + this.joy * 0.6;
    this.smile = lerpTau(this.smile, smileT, dt, 0.25);
    const browT = this.browT + (this.state === 'listening' ? 0.2 : 0) + this.joy * 0.2;
    this.brow = lerpTau(this.brow, browT, dt, 0.12);
    // ---- the whole picture is never perfectly still: breathing, a little sway, nods ----
    const live = speaking ? 1.5 : this.state === 'listening' ? 0.8 : 1;
    let hx = wob(t * 0.9, 1.3) * 0.5 * live, hy = wob(t * 0.7, 4.1) * 0.9 * live, hz = wob(t * 0.6, 7.7) * 0.0035 * live + (this.state === 'listening' ? 0.006 : 0);
    if (this.nodT >= 0) { const x = (t - this.nodT) / 0.55; if (x >= 1) this.nodT = -1; else hx += Math.sin(x * Math.PI) * 3.2 * this.nodAmp * (this.nodAmp > 0.7 && x > 0.5 ? Math.cos((x - 0.5) * Math.PI * 4) * 0.5 + 0.5 : 1) }
    const H = this.head; H.x = lerpTau(H.x, hx, dt, 0.12); H.y = lerpTau(H.y, hy, dt, 0.12); H.z = lerpTau(H.z, hz, dt, 0.15);
    this.breath = Math.sin(t * 1.55) * 0.5 + 0.5;
    this.draw();
  }
  draw() {
    if (!this.ready || !this.fit) return; const c = this.ctx, m = this.meta, M = m.mouth, E = m.eyes, f = this.fit, H = this.head, k = f.k;
    c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    const pv = m.pivot, sc = 1 + (this.breath || 0) * 0.0025;
    c.translate(f.x + H.y * k, f.y + (H.x + (this.breath || 0) * 0.5) * k); c.translate(pv[0] * k, pv[1] * k); c.rotate(H.z); c.scale(sc, sc); c.translate(-pv[0] * k, -pv[1] * k); c.scale(k, k);
    c.drawImage(this.base, 0, 0);
    // ---- mouth: the four nearest pictures of the grid, mixed; at rest her smile ----
    const o = this.o, s = this.s, sm = clamp((this.smile - 0.3) * 1.5, 0, 1) * (1 - clamp(o * 6, 0, 1)) * (1 - Math.abs(s));
    if (o > 0.004 || Math.abs(s) > 0.01 || sm > 0.01) {
      const no = M.open.length, ns = M.shape.length, fo = o * (no - 1), i0 = Math.min(no - 1, Math.floor(fo)), i1 = Math.min(no - 1, i0 + 1), u = fo - i0;
      const fs = (s + 1) / 2 * (ns - 1), j0 = Math.min(ns - 1, Math.floor(fs)), j1 = Math.min(ns - 1, j0 + 1), v = fs - j0;
      const put = (x, i, a) => { if (a <= 0.004) return; x.globalAlpha = Math.min(1, a); x.drawImage(this.mouthA, (i % M.cols) * M.w, Math.floor(i / M.cols) * M.h, M.w, M.h, 0, 0, M.w, M.h) };
      const a = this.mc.getContext('2d'); a.globalCompositeOperation = 'source-over'; put(a, i0 * ns + j0, 1); put(a, i0 * ns + j1, v);
      if (u > 0.004 && i1 !== i0) { const b = this.mc2.getContext('2d'); put(b, i1 * ns + j0, 1); put(b, i1 * ns + j1, v); a.globalAlpha = u; a.drawImage(this.mc2, 0, 0) }
      if (sm > 0.01) { const S = M.smile; if (sm <= 0.5) put(a, S[0], sm * 2); else { put(a, S[0], 1); put(a, S[1], (sm - 0.5) * 2) } }
      a.globalAlpha = 1; a.globalCompositeOperation = 'destination-in'; a.drawImage(this.mmask, 0, 0, M.w, M.h); c.drawImage(this.mc, M.x, M.y);
    }
    // ---- eyes and brows ----
    const bl = this.bl || 0, gz = this.gaze, br = clamp(this.brow * 1.7, 0, 1);
    if (bl > 0.01 || gz > 0.01 || br > 0.01) {
      const x = this.ec.getContext('2d'), F = E.frames, put = (i, a) => { if (a <= 0.004) return; x.globalAlpha = Math.min(1, a); x.drawImage(this.eyesA, (i % E.cols) * E.w, Math.floor(i / E.cols) * E.h, E.w, E.h, 0, 0, E.w, E.h) };
      x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.drawImage(this.base, E.x, E.y, E.w, E.h, 0, 0, E.w, E.h);
      put(F.brow, br); put(F[this.gazeKind], gz);
      if (bl <= 0.5) put(F.half, bl * 2); else { put(F.half, 1); put(F.shut, (bl - 0.5) * 2) }
      x.globalAlpha = 1; x.globalCompositeOperation = 'destination-in'; x.drawImage(this.emask, 0, 0, E.w, E.h); c.drawImage(this.ec, E.x, E.y);
    }
  }
  set(name, v) { this.w[name] = v }
  renderOnce() { this.draw() }
  pause(p) { this.paused = !!p; this.last = performance.now() }
  dispose() { this.disposed = true; cancelAnimationFrame(this.raf) }
}

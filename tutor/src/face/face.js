// PokeLearn-Tutorin: a natural-looking 3D head (Microsoft Rocketbox avatar, MIT licence) that really talks.
// The mouth shapes (visemes) come from the text that is spoken; their timing and strength follow the real sound:
// the lips close in pauses, open wider on loud vowels and meet on p/b/m. Blinking, small eye and head movements,
// breathing and a friendly resting face make her look alive while she listens.
import { WebGLRenderer, Scene, PerspectiveCamera, HemisphereLight, DirectionalLight, PMREMGenerator, SRGBColorSpace, NoColorSpace, ACESFilmicToneMapping, PCFSoftShadowMap, Vector3, DoubleSide, Quaternion, Euler, TextureLoader, CanvasTexture, Color } from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { visemesOf, VOWELS } from './visemes.js';

const VIS = ['Sil', 'PP', 'FF', 'TH', 'DD', 'KK', 'CH', 'SS', 'nn', 'RR', 'aa', 'E', 'I', 'O', 'U'];
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const ease = x => x * x * (3 - 2 * x);
const lerpTau = (cur, target, dt, tau) => cur + (target - cur) * (1 - Math.exp(-dt / tau));
const rnd = (a, b) => a + Math.random() * (b - a);
// smooth pseudo-random motion: a few slow sines with unrelated periods
const wob = (t, s) => (Math.sin(t * 0.83 + s) + Math.sin(t * 0.37 + s * 2.3) * 0.7 + Math.sin(t * 1.71 + s * 0.6) * 0.35) / 2.05;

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

const TWIST = 0.16, LID = 0.1, opts_noShadow = o => !!(o && o.noShadow);
export class TutorFace {
  constructor(canvas, opts = {}) {
    this.canvas = canvas; this.opts = opts; this.ready = false; this.disposed = false; this.paused = false;
    this.w = {}; this.cur = {};            // target and current morph weights
    this.state = 'idle';                   // idle | listening | thinking | speaking
    this.smile = 0.36; this.smileT = 0.36; this.brow = 0; this.browT = 0; this.joy = 0;
    this.track = null; this.clockFn = null; this.vis = {}; VIS.forEach(v => this.vis[v] = 0);
    this.t = 0; this.last = 0; this.nextBlink = 1.2; this.blinkT = -1; this.blinkDur = 0.15; this.dbl = false;
    this.gx = 0; this.gy = 0; this.gtx = 0; this.gty = 0; this.nextGaze = 0.8;
    this.head = { x: 0, y: 0, z: 0 }; this.nodT = -1; this.nodAmp = 0; this.energy = 0; this.lastPeak = 0;
  }
  async load(url, onProgress) {
    const r = this.renderer = new WebGLRenderer({ canvas: this.canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    r.outputColorSpace = SRGBColorSpace; r.toneMapping = ACESFilmicToneMapping; r.toneMappingExposure = 0.95; r.setClearColor(0x000000, 0);
    r.shadowMap.enabled = !opts_noShadow(this.opts); r.shadowMap.type = PCFSoftShadowMap;
    const scene = this.scene = new Scene();
    const pm = new PMREMGenerator(r); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.62; pm.dispose();
    scene.add(new HemisphereLight(0xfff1e2, 0x8d8078, 0.42));
    const key = this.key = new DirectionalLight(0xffeedd, 2.35); key.position.set(-0.9, 0.8, 1.5); scene.add(key);       // warm window light from the left
    const fill = new DirectionalLight(0xdde8ff, 0.55); fill.position.set(1.5, 0.2, 1.1); scene.add(fill);   // soft cool fill
    const rim = new DirectionalLight(0xffffff, 1.5); rim.position.set(0.8, 1.3, -1.5); scene.add(rim);      // light on hair and shoulders
    this.camera = new PerspectiveCamera(20, 1, 0.1, 20);
    const gltf = await new Promise((res, rej) => new GLTFLoader().load(url, res, e => { if (onProgress && e.total) onProgress(e.loaded / e.total) }, rej));
    const root = this.root = gltf.scene; scene.add(root);
    this.meshes = []; this.bones = {};
    root.traverse(o => {
      if (o.isBone) this.bones[o.name.replace(/^Bip01[ _]?/, '').replace(/[ _]/g, '')] = o;
      if (o.isMesh) {
        o.frustumCulled = false; o.castShadow = true; o.receiveShadow = true; if (o.morphTargetDictionary) this.meshes.push(o);
        const m = o.material; if (!m) return;
        if (/hair/i.test(m.name)) { m.transparent = true; m.alphaTest = 0.1; m.side = DoubleSide; m.roughness = 0.6; m.envMapIntensity = 0.7; m.depthWrite = true; o.renderOrder = 2 }
        else { if (/head/i.test(m.name)) this.skin = m; m.roughness = /head/i.test(m.name) ? 0.56 : 0.86; m.metalness = 0; if (m.normalScale) m.normalScale.set(0.9, 0.9) }
        m.needsUpdate = true;
      }
    });
    await this._skin(url);
    const B = this.bones; this.rest = {}; for (const k in B) this.rest[k] = B[k].quaternion.clone();
    // relaxed shoulders: the model comes with the arms stretched out
    if (B.LUpperArm) B.LUpperArm.rotateY(0.82); if (B.RUpperArm) B.RUpperArm.rotateY(-0.82);
    // nobody sits perfectly square to the camera: the shoulders are turned a little, the head comes back to the learner
    if (B.Spine1) B.Spine1.rotateX(TWIST);
    for (const k of ['LUpperArm', 'RUpperArm', 'Spine1']) if (B[k]) this.rest[k] = B[k].quaternion.clone();
    root.updateMatrixWorld(true);
    this.headPos = new Vector3(); (B.Head || root).getWorldPosition(this.headPos);
    const hp = this.headPos; this.target = new Vector3(hp.x, hp.y + 0.04, hp.z + 0.03);
    this.camera.position.set(hp.x + 0.015, hp.y + 0.06, hp.z + 1.2); this.camera.lookAt(this.target);
    // the window light throws soft shadows: under the chin, beside the nose, from the hair
    const dir = new Vector3(-0.72, 0.78, 1.5).normalize(); key.position.copy(hp).addScaledVector(dir, 2.2); key.target.position.copy(hp); scene.add(key.target);
    key.castShadow = true; key.shadow.mapSize.set(1024, 1024); const sc = key.shadow.camera; sc.left = -0.42; sc.right = 0.42; sc.top = 0.42; sc.bottom = -0.42; sc.near = 1; sc.far = 4; sc.updateProjectionMatrix(); key.shadow.bias = -0.0005; key.shadow.normalBias = 0.01; key.shadow.radius = 3;
    this.ready = true; this.resize(); this.last = performance.now();
    if (!this.opts.noLoop) { const loop = now => { if (this.disposed) return; this.raf = requestAnimationFrame(loop); if (!this.paused) this.frame(now) }; this.raf = requestAnimationFrame(loop) }
    return this;
  }
  // skin and eyes: how shiny each spot is comes from the artist's map (lips and nose catch the light, the eyes are wet);
  // a little warm light inside the skin softens the shadows the way real skin does; the lids shade the top of the eyes
  async _skin(url) {
    const m = this.skin; if (!m) return;
    try {
      const rt = await new TextureLoader().loadAsync(url.replace(/[^/]+$/, 'lena_rough.jpg'));
      rt.flipY = false; rt.colorSpace = NoColorSpace; if (m.map) { rt.wrapS = m.map.wrapS; rt.wrapT = m.map.wrapT } m.roughnessMap = rt; m.roughness = 1;
    } catch (e) { }
    try {
      const img = m.map.image, W = img.width, H = img.height, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d'); c.drawImage(img, 0, 0);
      const x = 0.195 * W, y = 0.86 * H, w = 0.135 * W, h = 0.135 * H, g = c.createLinearGradient(0, y, 0, y + h);
      g.addColorStop(0, 'rgba(58,40,40,0.58)'); g.addColorStop(0.42, 'rgba(58,40,40,0.3)'); g.addColorStop(1, 'rgba(58,40,40,0.2)'); c.fillStyle = g; c.fillRect(x, y, w, h);
      const tx = new CanvasTexture(cv); tx.flipY = false; tx.colorSpace = SRGBColorSpace; tx.wrapS = m.map.wrapS; tx.wrapT = m.map.wrapT; tx.anisotropy = 4; m.map = tx;
    } catch (e) { }
    m.emissiveMap = m.map; m.emissive = new Color(0.52, 0.2, 0.13); m.emissiveIntensity = 0.11; m.needsUpdate = true;
  }
  resize() {
    if (!this.renderer) return; const el = this.canvas, w = el.clientWidth || 300, h = el.clientHeight || 300;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h; this.camera.fov = w / h > 1.6 ? 15 : w / h > 1.15 ? 17 : w / h > 0.9 ? 19.5 : 22; this.camera.updateProjectionMatrix();
  }
  /* ---- what the tutor is doing ---- */
  setState(s) { this.state = s; if (s === 'thinking') { this.gtx = -0.55; this.gty = 0.45; this.nextGaze = this.t + 1.4 } else if (s !== 'speaking') { this.gtx = 0; this.gty = 0 } }
  react(kind) {
    if (kind === 'praise') { this.joy = 1; this.nodT = this.t; this.nodAmp = 1 }
    else if (kind === 'nod') { this.nodT = this.t; this.nodAmp = 0.8 }
    else if (kind === 'oops') { this.browT = 0.5; this.joy = 0.25; setTimeout(() => { this.browT = 0 }, 900) }
  }
  /* ---- speaking: track from lipTrack(); clock() gives the position in the sound in seconds (negative before it starts) ---- */
  speak(track, clock) { this.track = track; this.clockFn = clock; this.state = 'speaking'; this.lastPeak = 0 }
  stopSpeaking() { this.track = null; this.clockFn = null; if (this.state === 'speaking') this.state = 'idle' }
  _mouth(dt) {
    const tr = this.track, tgt = {}; VIS.forEach(v => tgt[v] = 0); let open = 0, speaking = false;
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
        open = g;
        // a small nod on stressed syllables
        if (g > 0.95 && this.t - this.lastPeak > 0.9 && Math.random() < 0.5) { this.lastPeak = this.t; this.nodT = this.t; this.nodAmp = 0.35; if (Math.random() < 0.4) { this.browT = 0.35; setTimeout(() => { this.browT = 0 }, 350) } }
      }
    }
    // fast towards a new shape (lips are quick), a little slower back
    for (const v of VIS) { const c = this.vis[v], tg = tgt[v]; this.vis[v] = lerpTau(c, tg, dt, tg > c ? (v === 'PP' ? 0.018 : 0.032) : 0.05) }
    const pp = this.vis.PP;
    for (const v of VIS) if (v !== 'Sil') this.w['v_' + v] = clamp(this.vis[v] * (v === 'PP' ? 1 : 1 - pp * 0.8), 0, 1);
    this.w.JawOpen = clamp(open * 0.1 * (1 - pp), 0, 0.2) * (speaking ? 1 : 0);
    return speaking;
  }
  frame(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - this.last) / 1000)); this.last = now; this.t += dt; const t = this.t, w = this.w;
    const speaking = this._mouth(dt);
    // ---- blinking: every 2.5–5.5 s, sometimes twice; more often right after speaking ----
    if (this.blinkT < 0 && t > this.nextBlink) { this.blinkT = t; this.blinkDur = rnd(0.12, 0.17); this.dbl = Math.random() < 0.14 }
    let bl = 0;
    if (this.blinkT >= 0) { const x = (t - this.blinkT) / this.blinkDur; if (x >= 1) { this.blinkT = -1; this.nextBlink = this.dbl ? t + 0.16 : t + (this.state === 'thinking' ? rnd(1.5, 3.2) : rnd(2.4, 5.4)); this.dbl = false } else bl = x < 0.38 ? ease(x / 0.38) : ease(1 - (x - 0.38) / 0.62) }
    // ---- eyes: mostly on the learner, small jumps, a glance away while thinking ----
    if (t > this.nextGaze) { const away = this.state === 'thinking';
      if (away) { this.gtx = rnd(-0.7, -0.35); this.gty = rnd(0.25, 0.55); this.nextGaze = t + rnd(0.9, 1.8) }
      else if (Math.random() < 0.16) { this.gtx = rnd(-0.45, 0.45); this.gty = rnd(-0.2, 0.3); this.nextGaze = t + rnd(0.35, 0.8) }
      else { this.gtx = rnd(-0.07, 0.07); this.gty = rnd(-0.05, 0.06); this.nextGaze = t + rnd(0.7, 2.6) } }
    this.gx = lerpTau(this.gx, this.gtx, dt, 0.035); this.gy = lerpTau(this.gy, this.gty, dt, 0.035);
    const gx = this.gx, gy = this.gy;
    w.EyeLookOutLeft = clamp(gx, 0, 1) * 0.7; w.EyeLookInRight = clamp(gx, 0, 1) * 0.7; w.EyeLookInLeft = clamp(-gx, 0, 1) * 0.7; w.EyeLookOutRight = clamp(-gx, 0, 1) * 0.7;
    w.EyeLookUpLeft = w.EyeLookUpRight = clamp(gy, 0, 1) * 0.6; w.EyeLookDownLeft = w.EyeLookDownRight = clamp(-gy, 0, 1) * 0.6;
    // ---- face: friendly at rest, brighter after praise, attentive while listening ----
    this.joy = lerpTau(this.joy, 0, dt, 1.6);
    const smileT = (this.state === 'listening' ? 0.42 : this.state === 'thinking' ? 0.14 : speaking ? 0.2 : 0.36) + this.joy * 0.5;
    this.smile = lerpTau(this.smile, smileT, dt, 0.25);
    const browT = this.browT + (this.state === 'listening' ? 0.18 : 0) + this.joy * 0.25 + (this.state === 'thinking' ? -0.1 : 0);
    this.brow = lerpTau(this.brow, browT, dt, 0.12);
    const sm = this.smile * (1 - this.vis.O * 0.6 - this.vis.U * 0.7 - this.vis.PP * 0.4);
    w.MouthSmileLeft = w.MouthSmileRight = clamp(sm, 0, 1);
    w.CheekSquintLeft = w.CheekSquintRight = clamp(this.smile * 0.55 + this.joy * 0.2, 0, 1);
    w.EyeSquintLeft = w.EyeSquintRight = clamp(0.1 + this.smile * 0.25 + this.joy * 0.25, 0, 0.6);
    w.BrowInnerUp = clamp(this.brow, 0, 1); w.BrowOuterUpLeft = w.BrowOuterUpRight = clamp(this.brow * 0.7, 0, 1);
    w.BrowDownLeft = w.BrowDownRight = clamp(-this.brow, 0, 1) * 0.6;
    // relaxed lids: real eyes are never wide open at rest
    w.EyeBlinkLeft = w.EyeBlinkRight = clamp(LID + bl * (1 - LID) + clamp(-gy, 0, 1) * 0.25, 0, 1);
    w.EyeWideLeft = w.EyeWideRight = clamp(this.brow * 0.3, 0, 0.4) * (1 - bl);
    // ---- head and body: never perfectly still; livelier while speaking; a tilt while listening ----
    const live = speaking ? 1.5 : this.state === 'listening' ? 0.8 : 1;
    let hx = wob(t * 0.9, 1.3) * 0.022 * live + (this.state === 'thinking' ? -0.03 : 0), hy = wob(t * 0.7, 4.1) * 0.035 * live + gx * 0.06, hz = wob(t * 0.6, 7.7) * 0.014 * live + (this.state === 'listening' ? 0.045 : 0);
    if (this.nodT >= 0) { const x = (t - this.nodT) / 0.55; if (x >= 1) this.nodT = -1; else hx += Math.sin(x * Math.PI) * 0.075 * this.nodAmp * (this.nodAmp > 0.7 && x > 0.5 ? Math.cos((x - 0.5) * Math.PI * 4) * 0.5 + 0.5 : 1) }
    const H = this.head; H.x = lerpTau(H.x, hx, dt, 0.12); H.y = lerpTau(H.y, hy, dt, 0.12); H.z = lerpTau(H.z, hz, dt, 0.15);
    const B = this.bones, q = new Quaternion();
    const turn = (name, x, y, z) => { const b = B[name]; if (!b) return; q.setFromEuler(new Euler(x, y, z, 'XYZ')); b.quaternion.copy(this.rest[name]).multiply(q) };
    // this rig: the bone's local Z nods (down = +), X turns left/right, Y tilts
    turn('Head', H.y * 0.65 - TWIST * 0.62, H.z * 0.65 + 0.028, H.x * 0.65); turn('Neck', H.y * 0.35 - TWIST * 0.3, H.z * 0.35 + 0.012, H.x * 0.35);
    const br = Math.sin(t * 1.55) * 0.5 + 0.5; turn('Spine2', 0, 0, -br * 0.006 - (speaking ? this.energy * 0.004 : 0));
    this._apply(dt); this.renderer.render(this.scene, this.camera);
  }
  _apply() { for (const m of this.meshes) { const d = m.morphTargetDictionary, inf = m.morphTargetInfluences; for (const k in this.w) { const i = d[k]; if (i !== undefined) inf[i] = this.w[k] } } }
  set(name, v) { this.w[name] = v }
  renderOnce() { this._apply(); this.renderer.render(this.scene, this.camera) }
  pause(p) { this.paused = !!p; this.last = performance.now() }
  dispose() { this.disposed = true; cancelAnimationFrame(this.raf); try { this.renderer.dispose(); this.renderer.forceContextLoss() } catch (e) { } }
}
export { VIS, visemesOf };

# Builds the talking-face pictures for the app from one portrait:
#   python3 make_face.py portrait.png  x y w h  outdir   (x y w h = the face from brows to chin, cheek to cheek)
# Out: base.jpg (the portrait, face redrawn neutral), mouth.jpg + mouth_mask.png, eyes.jpg + eyes_mask.png, face.json
import sys, json, os, numpy as np, cv2
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import lp
src_path, box, out = sys.argv[1], tuple(int(v) for v in sys.argv[2:6]), sys.argv[6]; os.makedirs(out, exist_ok=True)
K = float(os.environ.get("CROP_K", "2.0")); UP = float(os.environ.get("CROP_UP", "0.05"))
src = cv2.cvtColor(cv2.imread(src_path), cv2.COLOR_BGR2RGB)
rx, ry, side = lp.crop_rect(box, K, UP); sc = 512.0 / side
canvas = cv2.resize(src, (int(round(src.shape[1] * sc)), int(round(src.shape[0] * sc))), interpolation=cv2.INTER_LANCZOS4)
cx, cy = int(round(rx * sc)), int(round(ry * sc)); pad = max(0, -cx, -cy, cx + 512 - canvas.shape[1], cy + 512 - canvas.shape[0])
assert pad == 0, "the face crop leaves the picture: choose a smaller CROP_K or a portrait with more room (%d px missing)" % pad
crop = canvas[cy:cy + 512, cx:cx + 512].copy(); F = lp.Face(crop); print("pose", [round(v, 1) for v in F.pose], flush=True)
# the redrawn face goes back into the portrait through a soft-edged window
ramp = np.clip(np.minimum(np.arange(512), np.arange(512)[::-1]) / 44.0, 0, 1); win = np.minimum.outer(ramp, ramp)[..., None] ** 1.5
def full(e=None):
    o = F.render(e).astype(np.float32); c = canvas.copy().astype(np.float32); c[cy:cy + 512, cx:cx + 512] = o * win + c[cy:cy + 512, cx:cx + 512] * (1 - win); return c
OS = float(os.environ.get("OUT_SCALE", "1.5")); PAD = int(float(os.environ.get("PAD", "380")) * OS)
EYE_Y = [float(v) * OS for v in os.environ.get("EYE_Y", "200,300").split(",")]; MOUTH_Y = [float(v) * OS for v in os.environ.get("MOUTH_Y", "305,505").split(",")]
XLIM = [float(v) * OS for v in os.environ.get('XLIM', '129,408').split(',')]
HAIR_TOP = float(os.environ.get("HAIR_TOP", "36")); MOUTH_AT = float(os.environ.get("MOUTH", "388"))
CACHE = out + "/../frames"; os.makedirs(CACHE, exist_ok=True)
def cached(name, fn):
    f = f"{CACHE}/{name}.png"
    if not os.path.exists(f): cv2.imwrite(f, cv2.cvtColor(np.clip(fn(), 0, 255).astype(np.uint8), cv2.COLOR_RGB2BGR))
    im = cv2.cvtColor(cv2.imread(f), cv2.COLOR_BGR2RGB).astype(np.float32)
    if OS != 1: im = cv2.resize(im, None, fx=OS, fy=OS, interpolation=cv2.INTER_LANCZOS4); im = np.clip(im * 1.45 - cv2.GaussianBlur(im, (0, 0), 1.3) * 0.45, 0, 255)
    return im
base = cached("base", full)
def shot(**kw):
    name = "_".join(f"{k}{v:g}" for k, v in sorted(kw.items())); print(name, flush=True); return cached(name, lambda: full(lp.expr(**kw)))
OPEN = [0, 20, 42, 68]; SHAPE = [-1, -0.5, 0, 0.5, 1]; WOO, EEE = 15, 14
mouth = [base if (a == 0 and s == 0) else shot(aaa=a, woo=-s * WOO if s < 0 else 0, eee=s * EEE if s > 0 else 0) for a in OPEN for s in SHAPE]
mouth += [shot(smile=0.45), shot(smile=0.9)]
eyes = {"half": shot(eyes=-10), "shut": shot(eyes=-20), "brow": shot(eyebrow=9), "left": shot(pupil_x=-9), "right": shot(pupil_x=9), "away": shot(pupil_x=-9, pupil_y=7)}
def region(frames, name, cols, ylim):
    d = np.max([np.abs(f - base).mean(2) for f in frames], 0); d = cv2.GaussianBlur(d, (0, 0), 3 * OS)
    a = np.clip((d - 5.0) / 7.0, 0, 1); k = int(19 * OS) | 1; a = cv2.dilate(a, np.ones((k, k), np.uint8)); a = cv2.GaussianBlur(a, (0, 0), 8 * OS)
    xx = np.arange(a.shape[1], dtype=np.float32); a *= (np.clip((xx - XLIM[0]) / (20 * OS), 0, 1) * np.clip((XLIM[1] - xx) / (20 * OS), 0, 1))[None, :]
    yy = np.arange(a.shape[0], dtype=np.float32); a *= (np.clip((yy - ylim[0]) / (22 * OS), 0, 1) * np.clip((ylim[1] - yy) / (22 * OS), 0, 1))[:, None]
    ys, xs = np.where(a > 0.03); x0, x1, y0, y1 = max(0, xs.min() - 2), min(base.shape[1], xs.max() + 3), max(0, ys.min() - 2), min(base.shape[0], ys.max() + 3)
    x0 -= x0 % 2; y0 -= y0 % 2; w = x1 - x0; h = y1 - y0; w += w % 2; h += h % 2; w = min(w, base.shape[1] - x0); h = min(h, base.shape[0] - y0)
    m = a[y0:y0 + h, x0:x0 + w].copy(); e = 14.0; rx_ = np.clip(np.minimum(np.arange(w), np.arange(w)[::-1]) / e, 0, 1); ry_ = np.clip(np.minimum(np.arange(h), np.arange(h)[::-1]) / e, 0, 1); m *= np.minimum.outer(ry_, rx_)
    rows = (len(frames) + cols - 1) // cols; atlas = np.zeros((rows * h, cols * w, 3), np.uint8)
    for i, f in enumerate(frames): atlas[(i // cols) * h:(i // cols) * h + h, (i % cols) * w:(i % cols) * w + w] = np.clip(f[y0:y0 + h, x0:x0 + w], 0, 255).astype(np.uint8)
    cv2.imwrite(f"{out}/{name}.jpg", cv2.cvtColor(atlas, cv2.COLOR_RGB2BGR), [cv2.IMWRITE_JPEG_QUALITY, 88])
    x0 += PAD
    rgba = np.zeros((h, w, 4), np.uint8); rgba[..., :3] = 255; rgba[..., 3] = (np.clip(m, 0, 1) * 255).astype(np.uint8); cv2.imwrite(f"{out}/{name}_mask.png", rgba)
    return {"x": int(x0), "y": int(y0), "w": int(w), "h": int(h), "cols": cols}
M = region(mouth, "mouth", 5, MOUTH_Y); M.update(open=[a / OPEN[-1] for a in OPEN], shape=SHAPE, smile=[20, 21])
names = list(eyes); E = region([eyes[k] for k in names], "eyes", 3, EYE_Y); E["frames"] = {k: i for i, k in enumerate(names)}
# The picture is widened to both sides with the colour of its edge. PAD_GRAD=1: a wall that gets darker or lighter towards the edge
# (light falling from one side) keeps doing so for a while beyond it, so that no crease shows where the picture ends.
GRAD = float(os.environ.get("PAD_GRAD", "0")); YB = float(os.environ.get("WALL_Y", "455")); FADE = float(os.environ.get("PAD_FADE", "230"))   # WALL_Y: where the shoulders start at the edge; PAD_FADE: how far they run on, in px
def side(col, slope=None):
    blur = lambda c: cv2.GaussianBlur(c.reshape(-1, 1, 3), (1, 0), 0, sigmaY=14 * OS).reshape(-1, 3)
    col = blur(col); wall = col.copy(); yb = int(YB * OS); wall[yb:] = wall[yb - 1]; d = np.arange(PAD, dtype=np.float32)
    t = np.clip(d / (FADE * OS), 0, 1); t = (t * t * (3 - 2 * t))[None, :, None]; out = col[:, None, :] * (1 - t) + wall[:, None, :] * t
    if GRAD and slope is not None:
        Lc = 120.0 * OS; g = np.clip(blur(slope) * GRAD, -45.0 / Lc, 45.0 / Lc); g[yb:] = g[yb - 1]; out = out - g[:, None, :] * (Lc * (1 - np.exp(-d / Lc)))[None, :, None]
    return out
ks = int(60 * OS)   # how the wall changes over the outermost 60 px, per row: (inner - edge) / distance
rng = np.random.default_rng(7); L = side(base[:, :5].mean(1), (base[:, ks:ks + 8].mean(1) - base[:, :8].mean(1)) / ks)[:, ::-1]; R = side(base[:, -5:].mean(1), (base[:, -ks - 8:-ks].mean(1) - base[:, -8:].mean(1)) / ks)
wide = np.concatenate([L + rng.normal(0, 1.6, L.shape), base, R + rng.normal(0, 1.6, R.shape)], 1)
cv2.imwrite(f"{out}/base.jpg", cv2.cvtColor(np.clip(wide, 0, 255).astype(np.uint8), cv2.COLOR_RGB2BGR), [cv2.IMWRITE_JPEG_QUALITY, 90])
top = (HAIR_TOP + 45) * OS; meta = {"w": wide.shape[1], "h": wide.shape[0], "focus": [int(PAD + (cx + 256) * OS), int((cy + 512 * 0.44) * OS)], "faceW": int(round(box[2] * sc * OS)), "pivot": [int(PAD + (cx + 256) * OS), int((cy + 512 * 0.9) * OS)], "top": int(top), "headH": int((MOUTH_AT * OS - top) / 0.58), "mouth": M, "eyes": E}
json.dump(meta, open(f"{out}/face.json", "w")); print(json.dumps(meta)); print({f: os.path.getsize(f"{out}/{f}") for f in sorted(os.listdir(out))})
# a contact sheet to look at
c0, c1, c5 = int(cy * OS), int(cx * OS), int(512 * OS)
sheet = [cv2.resize(np.clip(f[c0:c0 + c5, c1:c1 + c5], 0, 255).astype(np.uint8), (200, 200), interpolation=cv2.INTER_AREA) for f in mouth + list(eyes.values())]
while len(sheet) % 7: sheet.append(np.zeros((200, 200, 3), np.uint8))
cv2.imwrite(f"{out}/../sheet.jpg", cv2.cvtColor(np.concatenate([np.concatenate(sheet[i:i + 7], 1) for i in range(0, len(sheet), 7)], 0), cv2.COLOR_RGB2BGR), [cv2.IMWRITE_JPEG_QUALITY, 85])

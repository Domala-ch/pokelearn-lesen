"""Records PokeLearn dictations with a natural voice (Qwen3-TTS 1.7B, Apache 2.0).

Input  jobs.json (from voice_jobs.py): texts already split into sentences (s), dictation
       pieces (c) and piece parts without punctuation (p), plus the voice (f/m) per text.
Output audio/v/<lang>-<v>-<id>-<hash>.mp3 (all clips of one text in one file, separated by
       silence) and audio/v/index.json with the start/length of every clip – the same format
       the app already uses for recordings.
Every clip is checked by speech recognition (faster-whisper); a clip that does not say the
text (a known weakness of generative voices: skipped or repeated words) is generated again.
Each finished text is committed and pushed right away, so a long run never loses work.
"""
import copy, difflib, json, os, re, subprocess, sys, time, unicodedata, wave, zlib
import numpy as np

T0 = time.time()
BUDGET = float(os.environ.get("BUDGET_MIN", "45")) * 60
OUT = "audio/v"
SR = 24000
GAP = 0.45
MARGIN = 0.08
SPEED = {"s": 1.0, "c": 1.0, "p": 1.0, "x": 1.0}   # natural speed; no time-stretching (it makes voices sound artificial)
VOICES = {f"{l}_{g}": f"tools/voices/{l}_{g}.wav" for l in ("de", "fr", "en") for g in ("f", "m")}
WLANG = {"de": "de", "fr": "fr", "en": "en", "pt": "pt", "br": "pt"}
LN = {"de": "German", "fr": "French", "en": "English", "pt": "Portuguese", "br": "Portuguese"}   # br: Portuguese as in Brazil
REFTEXT = json.load(open("tools/voices/reftext.json"))
SHARD, SHARDS = int(os.environ.get("SHARD", "0")), int(os.environ.get("SHARDS", "1"))

os.makedirs(OUT, exist_ok=True)
SERVE = bool(os.environ.get("SERVE"))   # keep running and pick up new texts and words within a minute


REDO = {}      # {key: n}: recordings that were found to be wrong and are made again (see voice_jobs.py)


def load_jobs():
    j = json.load(open("jobs.json"))
    REDO.update(j.get("redo", {}))
    j["jobs"] = j["jobs"][SHARD::SHARDS]   # parallel runners each take every n-th text (the most urgent ones first)
    j["words"] = j.get("words", [])[SHARD::SHARDS]
    # sentences of the language course: every runner always takes the same ones, whenever it looks
    j["says"] = [x for x in j.get("says", []) if zlib.crc32(x["k"].encode()) % SHARDS == SHARD]
    return j


jobs = load_jobs()
if not SERVE and not jobs["jobs"] and not jobs["words"] and not jobs["says"]:
    sys.exit(0)

import torch, librosa
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from voice_clean import debreath
from voice_ear import hear, off
from voice_sound import swallowed, lisbon
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "voices"))
from br_spell import br as brazilian, voiced
from qwen_tts import Qwen3TTSModel
from faster_whisper import WhisperModel

# leave one core to the GitHub runner itself: a fully loaded machine can miss the runner's heartbeat
# («The hosted runner lost communication with the server», 4 Dec)
NT = max(1, (os.cpu_count() or 4) - 1)
torch.set_num_threads(NT)
TTS = Qwen3TTSModel.from_pretrained(os.environ.get("TTS_MODEL", "Qwen/Qwen3-TTS-12Hz-1.7B-Base"), device_map="cpu",
                                    dtype=torch.bfloat16 if os.environ.get("TTS_BF16") else torch.float32)
ASR = WhisperModel("small", device="cpu", compute_type="int8", cpu_threads=NT)
print(f"models loaded in {time.time()-T0:.0f}s", flush=True)
cur_voice = None


def norm(t):
    t = unicodedata.normalize("NFKC", t.lower()).replace("ß", "ss")
    t = re.sub(r"[«»\"„“”‹›.,!?;:()\-–—']", " ", t)
    return re.sub(r"\s+", " ", t).strip()


def clean(t, lang):
    t = re.sub(r'[«»"„“”‹›]', "", t)
    t = re.sub(r"\s+", " ", t).strip()
    if not re.search(r"[.,!?;:]$", t):
        t += "."          # a closing mark gives the model a clean ending (no trailing babble)
    return t


def trim(w):
    a = np.abs(w)
    thr = max(5e-4, a.max() * 0.01)
    idx = np.where(a > thr)[0]
    if not len(idx):
        return w
    s = max(0, idx[0] - int(0.06 * SR)); e = min(len(w), idx[-1] + int(0.10 * SR))
    return w[s:e]


def similarity(audio, text, lang):
    a16 = librosa.resample(audio, orig_sr=SR, target_sr=16000)
    segs, _ = ASR.transcribe(a16, language=WLANG[lang], beam_size=1, vad_filter=False, condition_on_previous_text=False)
    heard = norm(" ".join(s.text for s in segs))
    return difflib.SequenceMatcher(None, heard.split(), norm(text).split()).ratio(), heard


def word_times(audio, lang):
    """[(normalized word, start s, end s)] of a clip, from the speech recogniser's word timestamps."""
    a16 = librosa.resample(audio, orig_sr=SR, target_sr=16000)
    segs, _ = ASR.transcribe(a16, language=WLANG[lang], beam_size=5, vad_filter=False, condition_on_previous_text=False, word_timestamps=True)
    out = []
    for sg in segs:
        for w in (sg.words or []):
            for t in norm(w.word).split():
                out.append((t, w.start, w.end))
    return out


CUT = 3            # 3: pieces are only cut in real pauses and every cut piece is checked (2: cut at the quietest spot)
PAUSE_DB = -45.0   # a real pause: this much quieter than the loudest 10-ms frame of the recording …
PAUSE_MIN = 4      # … for at least 40 ms (closures inside words, like the t in «Kärtchen», are shorter or louder)


def frame_db(x):
    """level of every 10-ms frame in dB, relative to the loudest frame"""
    f = int(0.01 * SR)
    n = len(x) // f
    if n == 0:
        return np.zeros(0)
    e = np.sqrt(np.mean(np.asarray(x[: n * f], dtype=np.float64).reshape(n, f) ** 2, axis=1))
    return 20 * np.log10(e / (e.max() + 1e-12) + 1e-12)


def pauses(audio):
    """[(start s, end s)] of the real pauses inside a recording (silence at its edges does not count)"""
    e, out, i = frame_db(audio), [], 0
    while i < len(e):
        if e[i] < PAUSE_DB:
            j = i
            while j < len(e) and e[j] < PAUSE_DB:
                j += 1
            if i > 0 and j < len(e) and j - i >= PAUSE_MIN:
                out.append((i * 0.01, j * 0.01))
            i = j
        else:
            i += 1
    return out


def ends_clean(w):
    """False if the voice stopped in the middle of a sound (the last 10–40 ms are still loud)"""
    e = frame_db(w)
    return len(e) < 8 or float(np.mean(e[-4:-1])) < -30


def says(x, text, lang):
    """does the clip say exactly this text – nothing cut off at either end and nothing of the next word?"""
    a16 = librosa.resample(x, orig_sr=SR, target_sr=16000)
    segs, _ = ASR.transcribe(a16, language=WLANG[lang], beam_size=5, vad_filter=False, condition_on_previous_text=False)
    heard = norm(" ".join(s.text for s in segs))
    h, g = heard.replace(" ", ""), norm(text).replace(" ", "")
    if not h or not g:
        return False, heard
    r = difflib.SequenceMatcher(None, h, g, autojunk=False).ratio()
    return r >= 0.8 and h[:2] == g[:2] and h[-2:] == g[-2:], heard


def lead_trim(x):
    """Drop everything before the first word: silence and an in-breath (quiet noise that is not attached to the word).
    Soft first sounds (s, f, sch, h) stay: from the first loud frame we go back as long as the sound continues."""
    f = int(0.01 * SR)
    n = len(x) // f
    if n < 5:
        return x
    e = 20 * np.log10(np.sqrt(np.mean(x[: n * f].reshape(n, f) ** 2, axis=1)) / (np.abs(x).max() + 1e-9) + 1e-9)
    on = next((i for i in range(n) if e[i] > -24), None)
    if on is None or on == 0:
        return x
    k = on
    while k > 0 and e[k - 1] > -42 and on - k < 15:
        k -= 1
    start = max(0, k * f - int(0.02 * SR))
    y = x[start:].copy()
    fd = min(len(y) // 4, int(0.008 * SR))
    if fd > 0:
        y[:fd] *= np.linspace(0, 1, fd, dtype=np.float32)
    return np.concatenate([np.zeros(int(0.04 * SR), dtype=np.float32), y])


def missing(x, text, lang):
    """what the second listener misses: 0 = every sound of the text is there (a wrong or lost beginning counts double)"""
    try:
        return off(text, hear(x, SR, lang), lang)
    except Exception as e:
        print("  second listener:", repr(e)[:200], flush=True)
        return 0.0


def tidy(w, text, lang):
    """Takes the breath and the silence before the first word away – but never a part of the word itself. A quiet «St», «Sp» or a softly
    spoken «Das» looks like a breath; so the clip is listened to, and the gentler cut wins when the stronger one lost something."""
    raw = trim(w)
    a = lead_trim(trim(debreath(w, SR)[0]))
    if len(raw) - len(a) < int(0.03 * SR):
        return a, missing(a, text, lang)
    ma = missing(a, text, lang)
    if ma <= 0.02:
        return a, ma
    for x in (lead_trim(raw), soft(raw)):
        m = missing(x, text, lang)
        if m < ma - 0.02:
            a, ma = x, m
    return a, ma


def unclear(x, text, lang):
    """swallowed sounds of a sentence of the language course (see voice_sound.py): (most in one word, share of all)"""
    try:
        return swallowed(text, x, SR, lang)
    except Exception as e:
        print("  sound listener:", repr(e)[:200], flush=True)
        return 0, 0.0


PITCH = {"tf": 195, "tm": 130}      # how high Lena and Leo speak: the middle of their German recordings, in Hz


def above(x, g):
    """how far a sentence lies above the usual pitch of the person, in semitones. Now and then the model lets the voice jump up: it then sounds
    squeaky and like somebody else (27 Dec: the first Brazilian sample was sing-song, Lena spoke at 170 to 380 Hz, Leo at 245 instead of 130)"""
    try:
        f = librosa.pyin(librosa.resample(np.asarray(x, dtype=np.float32), orig_sr=SR, target_sr=16000), fmin=70, fmax=600, sr=16000,
                         frame_length=1024, hop_length=256)[0]
        f = f[~np.isnan(f)]
        return 12 * float(np.log2(np.median(f) / PITCH[g])) if len(f) >= 8 else 0.0
    except Exception as e:
        print("  pitch:", repr(e)[:200], flush=True)
        return 0.0


def calmer(x, rate):
    """a hurried sentence a little slower, at the same pitch (ffmpeg atempo works on the waveform: no metallic sound at these small steps)"""
    try:
        r = subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", f"atempo={rate:.3f}", "-f", "f32le", "-"],
                           input=np.asarray(x, dtype=np.float32).tobytes(), stdout=subprocess.PIPE, check=True).stdout
        y = np.frombuffer(r, dtype=np.float32).copy()
        return y if len(y) >= len(x) else x
    except Exception as e:
        print("  calmer:", repr(e)[:200], flush=True)
        return x


def soft(x):
    x = np.array(x, dtype=np.float32, copy=True)
    f = min(len(x) // 4, int(0.012 * SR))
    if f > 0:
        x[:f] *= np.linspace(0, 1, f, dtype=np.float32); x[-f:] *= np.linspace(1, 0, f, dtype=np.float32)
    return x


WT = {}


def pieces_from_sentence(audio, sent_text, groups, lang):
    """Cut the dictation pieces out of the recorded sentence, so they sound exactly like the whole sentence
    (same voice, same melody). groups: list of texts that together make up the sentence, in order.
    A cut is only made in a real pause between two words: a fluent voice often runs words together
    («vorbei‿und», «Kärtchen‿das»), and a cut there chops a word or keeps the start of the next one.
    Returns a list with one clip per group – None where no clean cut was possible (that piece is then
    recorded on its own) – or None if the words cannot be matched at all."""
    sw = norm(sent_text).split()
    gw = [norm(g).split() for g in groups]
    if sum(len(x) for x in gw) != len(sw) or [w for x in gw for w in x] != sw or any(not x for x in gw):
        return None
    if len(groups) == 1:
        return [audio]
    key = (id(audio), len(audio))
    if key not in WT:
        WT[key] = word_times(audio, lang)   # the pieces and the parts of a sentence share one transcription
    wt = WT[key]
    if not wt:
        return None
    sm = difflib.SequenceMatcher(None, [w for w, _, _ in wt], sw, autojunk=False)
    st, en = [None] * len(sw), [None] * len(sw)
    for a, b, n in sm.get_matching_blocks():
        for k in range(n):
            st[b + k], en[b + k] = wt[a + k][1], wt[a + k][2]
    P = pauses(audio)
    cuts, pos, used = [0], 0, set()
    for x in gw[:-1]:
        pos += len(x)
        cut = None
        if en[pos - 1] is not None and st[pos] is not None:
            # the speech recogniser's word times are rough (±0.2 s): take the real pause closest to the gap, longer ones first
            lo, hi = min(en[pos - 1], st[pos]) - 0.3, max(en[pos - 1], st[pos]) + 0.3
            mid = (en[pos - 1] + st[pos]) / 2
            cand = [p for p in P if p[1] > lo and p[0] < hi and p not in used]
            if cand:
                p = min(cand, key=lambda p: abs((p[0] + p[1]) / 2 - mid) - 0.5 * (p[1] - p[0]))
                used.add(p)
                cut = int((p[0] + p[1]) / 2 * SR)
        if cut is None:
            print(f"  no pause: …{' '.join(sw[max(0, pos - 2):pos])} | {' '.join(sw[pos:pos + 2])}…", flush=True)
        cuts.append(cut)
    cuts.append(len(audio))
    out = []
    for i, g in enumerate(groups):
        a, b = cuts[i], cuts[i + 1]
        if a is None or b is None or b - a < int(0.25 * SR) or (i and cuts[i - 1] is not None and a <= cuts[i - 1]):
            out.append(None)
            continue
        x = lead_trim(soft(audio[a:b]))   # a breath at the start of a piece (taken at the comma) is not played
        ok, heard = says(x, g, lang)
        if ok and missing(x, g, lang) > 0.1:      # a sound of the neighbouring word came along, or one was lost
            ok, heard = False, hear(x, SR, lang)
        if not ok or not ends_clean(x):
            print(f"  cut check: {g} | heard: {heard}", flush=True)
            out.append(None)
            continue
        out.append(soft(x))
    return out


PROMPTS = {}


def voice(lang, g):
    # the six voices were designed once with Qwen3-TTS VoiceDesign (tools/voices/design.py); every clip clones them
    k = f"{lang}_{g}"
    if g[0] == "t":
        # the tutor is one person in every language: the German dictation voice (f/m). In German it is cloned with its text; in another
        # language only the timbre is taken over, so the pronunciation is that of a native speaker (checked with a phoneme recogniser:
        # Portuguese as in Lisbon – «anos» with sh at the end, «Tiago» without tsh)
        # For Brazil the way of speaking comes from a Brazilian recording (br_f/br_m, designed for this) and the voice itself from the
        # dictation voice; the text is written the way Brazilians say it (br_spell.py: «dia» djia, «noite» noitchi)
        if k not in PROMPTS and lang == "br":
            de = TTS.create_voice_clone_prompt(ref_audio=VOICES[f"de_{g[1]}"], ref_text=REFTEXT["de"], x_vector_only_mode=True)[0]
            q = copy.copy(TTS.create_voice_clone_prompt(ref_audio=f"tools/voices/br_{g[1]}.wav", ref_text=REFTEXT["br"])[0])
            q.ref_spk_embedding = de.ref_spk_embedding
            PROMPTS[k] = [q]
        if k not in PROMPTS:
            PROMPTS[k] = TTS.create_voice_clone_prompt(ref_audio=VOICES[f"de_{g[1]}"], ref_text=REFTEXT["de"], x_vector_only_mode=lang != "de")
        return PROMPTS[k]
    if k not in PROMPTS:
        PROMPTS[k] = TTS.create_voice_clone_prompt(ref_audio=VOICES[k], ref_text=REFTEXT[lang])
    return PROMPTS[k]


cache = {}
FIRST = {}      # first takes that were made together (see together)


def limit(t):
    """longest sensible recording of a text, in steps of 80 ms: now and then the model does not find the end and would babble for minutes"""
    return int(12.5 * (2.5 + 0.13 * len(t)))


def spoken(t, lang, seed=1234):
    """(text, language) as the model gets them. Told «Portuguese» it falls back to Lisbon in places («gosta» goshta). With the Brazilian
    recording as its example, the Brazilian spelling and the language «Spanish» it keeps to São Paulo: clear s, open vowels, dj and tch
    (compared with a phoneme recogniser). The other takes are for the cases where that goes wrong."""
    if lang != "br":
        return t, LN[lang]
    if seed in (4242, 555):
        return brazilian(t, seed == 555), "Portuguese"
    return voiced(brazilian(t)) if seed == 9 else brazilian(t), "Spanish"


def together(items):
    """Several sentences in one go: on a processor the model spends its time reading its weights from memory, and a group of sentences
    reads them once – several times faster than one after the other. Every take is checked afterwards in synth, as always."""
    items = [(clean(t, l), l, g) for t, l, g in items]
    try:
        torch.manual_seed(1234)
        t0 = time.time()
        ws, sr = TTS.generate_voice_clone(text=[spoken(t, l)[0] for t, l, _ in items], language=[spoken(t, l)[1] for t, l, _ in items],
                                          voice_clone_prompt=[voice(l, g)[0] for _, l, g in items],
                                          max_new_tokens=max(limit(t) for t, _, _ in items))
        for (t, l, g), w in zip(items, ws):
            FIRST[(l, g, t)] = (np.asarray(w, dtype=np.float32), sr)
        print(f"  {len(items)} together: {sum(len(w) for w in ws) / sr:.0f} s of speech in {time.time() - t0:.0f} s", flush=True)
    except Exception as e:
        print("  together failed, one by one:", repr(e)[:300], flush=True)


def synth(text, kind, lang, g, again=0):
    """again: the n-th time this recording is made because the ones before were not good enough – other takes, both listeners also for single words"""
    ct = clean(text, lang)
    # a piece and the same words without the final mark share one recording
    key = (lang, g, norm(ct), kind if kind in ("s", "x") else "c")
    if g[0] == "t":      # here the closing mark matters: a stretch that goes on ends with a comma (the voice stays up)
        key = (lang, g, ct.lower(), "t")
    key += (again,)
    if key in cache:
        return cache[key]
    prompt = voice(lang, g)
    best, best_sim, best_heard, best_end = None, -9, "", True
    words = len(norm(ct).split())
    # short sentences of the language course are heard often: up to five takes, compared letter by letter
    for seed in (1234, 77, 4242, 9, 555) if not again else tuple(100 * again + i for i in range(1, 9)):
        ready = FIRST.pop((lang, g, ct), None) if seed == 1234 else None
        if ready is not None:
            ws, sr = [ready[0]], ready[1]
        else:
            torch.manual_seed(seed)
            ws, sr = TTS.generate_voice_clone(text=spoken(ct, lang, seed)[0], language=spoken(ct, lang, seed)[1], voice_clone_prompt=prompt, **({"max_new_tokens": limit(ct)} if g[0] == "t" else {}))
        w = np.asarray(ws[0], dtype=np.float32)
        if sr != SR:
            w = librosa.resample(w, orig_sr=sr, target_sr=SR)
        w, lost = tidy(w, ct, lang)   # no audible in-breath before the first word (or at pauses)
        # a clip far too long for its words has babble or repetitions
        if len(w) / SR > (0.8 + 0.11 * len(ct) if g[0] == "t" else 1.5 + words * 0.8):
            sim, heard = 0.0, "(too long)"
        else:
            sim, heard = similarity(w, ct, lang) if words >= 2 or lang == "br" or again else (1.0, "")
            if g[0] == "t" and heard:
                a, b = (heard, norm(ct)) if lang != "br" else (heard.replace(" ", ""), norm(ct).replace(" ", ""))
                sim = min(1.0, difflib.SequenceMatcher(None, a, b, autojunk=False).ratio() - 0.03)
        # the model sometimes stops in the middle of the last sound («Länge-», «applaudiert-»): try another take
        clean_end = ends_clean(w)
        score = sim - (0 if clean_end else 0.1) - 0.7 * lost
        clear = True
        if g[0] == "t" and sim > 0.5:
            # «wist» for «willst»: no word may lose two sounds; a sentence that is made again should lose none and not be hurried
            worst, share = unclear(w, ct, lang)
            hurry = max(0.0, len(ct) / (len(w) / SR) - 16) if again else 0.0
            score -= 0.12 * worst + 0.5 * share + 0.02 * hurry
            clear = worst < 2 if not again else worst == 0 and hurry < 0.5
            up = above(w, g)
            score -= 0.05 * max(0.0, up - 2)
            clear = clear and up <= 3
            if lang == "br":
                try:
                    n = lisbon(w, SR)
                except Exception as e:
                    print("  sound listener:", repr(e)[:200], flush=True); n = 0
                score -= 0.08 * min(n, 3)
                clear = clear and not n
        if score > best_sim:
            best, best_sim, best_heard, best_end = w, score, heard, clean_end
        if sim >= (0.88 if g[0] == "t" else 0.85) and clean_end and lost <= 0.1 and clear:
            break
    w = best
    fd = min(len(w) // 3, int(0.06 * SR))
    if not best_end and fd > 0:   # every take ended abruptly: let the last sound fade instead of a hard stop
        w = np.concatenate([w[:-fd], w[-fd:] * np.linspace(1, 0, fd, dtype=np.float32) ** 1.5, np.zeros(int(0.06 * SR), dtype=np.float32)])
    if g[0] == "t" and again and len(ct) >= 12 and len(ct) / (len(w) / SR) > 18:
        w = calmer(w, max(0.88, 17 / (len(ct) / (len(w) / SR))))
    if SPEED[kind] < 0.99:
        w = librosa.effects.time_stretch(w, rate=SPEED[kind]).astype(np.float32)
    pk = np.abs(w).max() or 1
    w = w / pk * 0.9
    cache[key] = w
    if best_sim < 0.85:
        print(f"  check {best_sim:.2f}: {ct} | heard: {best_heard}", flush=True)
    return w


def encode(wav, path, rate="64k"):
    tmp = path + ".wav"
    with wave.open(tmp, "wb") as f:
        f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR)
        f.writeframes((np.clip(wav, -1, 1) * 32767).astype("<i2").tobytes())
    af = ("highpass=f=80,equalizer=f=3200:t=q:w=1.1:g=1.5,highshelf=f=8000:g=-1,"
          "acompressor=threshold=-20dB:ratio=2.2:attack=8:release=120:makeup=1.5,loudnorm=I=-16:TP=-1.5:LRA=7")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", tmp, "-af", af, "-ar", str(SR), "-ac", "1",
                    "-c:a", "libmp3lame", "-b:a", rate, path], check=True)
    os.remove(tmp)


def build(clips, path):
    gap = np.zeros(int(GAP * SR), dtype=np.float32)
    parts, timing, pos = [gap], [], len(gap)
    for c in clips:
        timing.append([round(max(0, pos / SR - MARGIN), 3), round(len(c) / SR + 2 * MARGIN, 3)])
        parts += [c, gap]; pos += len(c) + len(gap)
    encode(np.concatenate(parts), path)
    return timing


def load_index():
    p = os.path.join(OUT, "index.json")
    if os.path.exists(p):
        return json.load(open(p))
    return {"version": 1, "texts": {}, "punct": {}, "words": {}}


def git_save(msg, files):
    """Commit only this run's new files plus the merged index; never touch recordings of the other runners."""
    if os.environ.get("PL_NOGIT"):
        return
    idxp = os.path.join(OUT, "index.json")
    mine = load_index()
    for _ in range(6):
        subprocess.run(["git", "fetch", "-q"], check=True)
        subprocess.run(["git", "reset", "-q", "@{u}"], check=True)               # history = theirs, our new files stay
        subprocess.run(["git", "checkout", "-q", "@{u}", "--", OUT], check=True)  # their recordings + their index
        theirs = load_index()
        theirs["texts"].update({k: v for k, v in mine["texts"].items() if k in NEW})
        theirs["punct"].update({k: v for k, v in mine["punct"].items() if k in NEWP})
        theirs.setdefault("words", {}).update({k: v for k, v in mine.get("words", {}).items() if k in NEWW})
        json.dump(theirs, open(idxp, "w"), ensure_ascii=False)
        subprocess.run(["git", "add", idxp] + files, check=True)
        if subprocess.run(["git", "diff", "--cached", "--quiet"]).returncode == 0:
            return
        subprocess.run(["git", "commit", "-q", "-m", msg], check=True)
        if subprocess.run(["git", "push", "-q"]).returncode == 0:
            return
        time.sleep(3)
    print("push failed", flush=True)


NEW, NEWP, NEWW = set(), set(), set()


def record_words():
    """speaker-button words: batches of up to 40 per language and voice, one file each"""
    by = {}
    for w in jobs.get("words", []):
        by.setdefault((w["lang"], w["v"]), []).append(w)
    for (lang, g), L in by.items():
        for b in range(0, len(L), 40):
            if time.time() - T0 > BUDGET:
                return
            batch = L[b:b + 40]
            t1 = time.time()
            clips = [synth(w["t"], "x", lang, g, max(0, REDO.get(w["k"], 0) - 1)) for w in batch]
            h = __import__("hashlib").md5("|".join(w["k"] + str(REDO.get(w["k"], "")) for w in batch).encode()).hexdigest()[:10]
            fn = f"w-{lang}-{g}-{h}.mp3"
            tm = build(clips, os.path.join(OUT, fn))
            idx = load_index()
            idx.setdefault("words", {})
            for w, seg in zip(batch, tm):
                idx["words"][w["k"]] = {"file": f"{OUT}/{fn}", "seg": seg, **({"r": REDO[w["k"]]} if w["k"] in REDO else {})}
                NEWW.add(w["k"])
            json.dump(idx, open(os.path.join(OUT, "index.json"), "w"), ensure_ascii=False)
            print(f"recorded {len(batch)} words ({lang}, {g}) in {time.time()-t1:.0f}s", flush=True)
            record_says(poll=True)
            git_save(f"Stimme: {len(batch)} Wörter ({lang}, {'Frau' if g=='f' else 'Mann'})", [os.path.join(OUT, fn)])


SAYDIR = os.environ.get("SAYDIR", "../stimme")


def say_sync():
    """newest state of the branch «stimme» (recordings of the language course) in its own folder"""
    run = lambda *a: subprocess.run(["git", *a], check=False).returncode
    if not os.path.isdir(SAYDIR):
        run("fetch", "-q", "--depth", "1", "origin", "stimme")
        run("worktree", "prune")
        run("worktree", "add", "-q", "--detach", SAYDIR, "FETCH_HEAD")
    else:
        subprocess.run(["git", "fetch", "-q", "--depth", "1", "origin", "stimme"], cwd=SAYDIR, check=False)
        subprocess.run(["git", "reset", "-q", "--hard", "FETCH_HEAD"], cwd=SAYDIR, check=False)


def say_save(new):
    """new: {key: mp3 bytes}. Commits the files and the merged list; tries again when another runner was faster."""
    os.makedirs(os.path.join(SAYDIR, "t"), exist_ok=True)
    ip = os.path.join(SAYDIR, "t", "index.json")
    want = set(json.load(open("jobs.json")).get("saywant", []))
    for n in range(10):
        if not os.environ.get("PL_NOGIT"):
            say_sync()
        idx = json.load(open(ip)) if os.path.exists(ip) else {"v": 1, "k": {}}
        for k, b in new.items():
            open(os.path.join(SAYDIR, "t", k + ".mp3"), "wb").write(b)
            idx["k"][k] = int(time.time() // 86400)
            if k in REDO:
                idx.setdefault("r", {})[k] = REDO[k]
        # lessons that were spoken long ago are not needed any more
        old = [k for k, d in idx["k"].items() if d < time.time() // 86400 - 60 and k not in want] if len(want) else []
        for k in old:
            idx["k"].pop(k)
            idx.get("r", {}).pop(k, None)
            try:
                os.remove(os.path.join(SAYDIR, "t", k + ".mp3"))
            except OSError:
                pass
        json.dump(idx, open(ip, "w"), separators=(",", ":"))
        if os.environ.get("PL_NOGIT"):
            return
        g = lambda *a: subprocess.run(["git", *a], cwd=SAYDIR).returncode
        g("add", "-A", "t"); g("commit", "-q", "-m", f"Sprachkurs: {len(new)} Aufnahmen")
        if g("push", "-q", "origin", "HEAD:stimme") == 0:
            return
        time.sleep(1 + 2 * np.random.rand())
    print("push of the language course failed", flush=True)


SAID = set()


def record_says(poll=False):
    """the language course comes first: whoever waits for a lesson should not wait for dictations that are weeks away"""
    global jobs
    if poll and SERVE and not os.environ.get("PL_NOGIT"):
        subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), "voice_jobs.py")], check=False, stdout=subprocess.DEVNULL)
        todo = load_jobs()["says"]
    else:
        todo = jobs.get("says", [])
    todo = [x for x in todo if x["k"] not in SAID]
    # the most urgent 24 at a time, in groups of eight of the same kind and similar length
    groups = []
    # a new lesson is wanted now: its first sentences (the goal, the dialogue) in a small group of their own – eight together take two to ten minutes
    head = 3 if len(todo) > 3 else 0
    if head:
        groups.append(todo[:head])
    for a in range(head, len(todo), 24):
        for kind in (True, False):
            L = sorted((x for x in todo[a:a + 24] if (x["lang"] == "de") == kind), key=lambda x: len(x["t"]))
            groups += [L[i:i + 8] for i in range(0, len(L), 8)]
    for b, group in enumerate(groups):
        if time.time() - T0 > BUDGET:
            return
        t1, new, sec = time.time(), {}, 0
        FIRST.clear()
        batch = [x for x in group if REDO.get(x["k"], 0) <= 1]
        if len(batch) > 1:
            together([(x["t"], x["lang"], "t" + x["v"]) for x in batch])
        for x in group:
            SAID.add(x["k"])
            try:
                w = synth(x["t"], "s", x["lang"], "t" + x["v"], max(0, REDO.get(x["k"], 0) - 1))
                tmp = f"/tmp/say{SHARD}.mp3"
                encode(np.concatenate([np.zeros(int(.05 * SR), np.float32), w, np.zeros(int(.1 * SR), np.float32)]), tmp, "48k")
                new[x["k"]] = open(tmp, "rb").read(); sec += len(w) / SR
            except Exception as e:
                print("  not recorded:", x["k"], repr(e)[:200], flush=True)
        if new:
            say_save(new)
        print(f"recorded {len(new)} sentences of the language course ({sec:.0f} s of speech) in {time.time()-t1:.0f}s", flush=True)
        if b % 3 == 2 and poll is False and SERVE:   # a newer lesson may have come in meanwhile
            return


def main():
    PW = jobs.get("punct", {})
    done = 0
    record_says()
    record_words()
    for j in jobs["jobs"]:
        if time.time() - T0 > BUDGET:
            print("time budget reached; the next run continues", flush=True)
            break
        lang, g = j["lang"], j["v"]
        k = f'{lang}-{g}-{j["id"]}-{j["h"]}'
        t1 = time.time()
        WT.clear()
        if len(cache) > 400:   # a long run records many texts: do not let the clip cache grow for hours
            cache.clear()
        idx = load_index()
        newfiles = []
        pk = f"{lang}-{g}"
        if pk not in idx["punct"] and PW.get(lang):
            keys = list(PW[lang].keys())
            fn = f"punct-{pk}.mp3"
            t = build([synth(PW[lang][x], "x", lang, g) for x in keys], os.path.join(OUT, fn))
            idx["punct"][pk] = {"file": f"{OUT}/{fn}", "map": dict(zip(keys, t)), "clean": 1}
            NEWP.add(pk); newfiles.append(os.path.join(OUT, fn))
        clips = []
        def add(text, kind):
            clips.append(synth(text, kind, lang, g)); return len(clips) - 1
        def put(x):
            clips.append(x); return len(clips) - 1
        si = [add(x, "s") for x in j["s"]]
        # dictation pieces and their parts are cut out of the sentence recordings (same melody as the first reading);
        # only where that is not possible a piece is recorded on its own
        ci, pi, ci_by, pi_by, cut_ok = [None] * len(j["c"]), [None] * len(j["c"]), {}, {}, 0
        c_pos = 0
        for s_idx, sent in enumerate(j["s"]):
            nw, grp = len(norm(sent).split()), []
            while c_pos < len(j["c"]) and sum(len(norm(j["c"][q]).split()) for q in grp) < nw:
                grp.append(c_pos); c_pos += 1
            sub = [(q, r, part) for q in grp for r, part in enumerate(j["p"][q])]
            sent_audio = clips[si[s_idx]]
            # parts are only cut separately where a piece has punctuation inside (otherwise the part is the piece)
            split = any(len(j["p"][q]) != 1 or norm(j["p"][q][0]) != norm(j["c"][q]) for q in grp)
            cc = pieces_from_sentence(sent_audio, sent, [j["c"][q] for q in grp], lang) if grp else None
            pp = pieces_from_sentence(sent_audio, sent, [x[2] for x in sub], lang) if sub and split else None
            for q, x in zip(grp, cc or []):
                if x is not None:
                    ci[q] = si[s_idx] if x is sent_audio else put(x)   # a piece that is the whole sentence shares its clip
                    cut_ok += 1
            for (q, r, _), x in zip(sub, pp or []):
                if x is not None:
                    pi_by[(q, r)] = put(x)
        for q in range(len(j["c"])):
            if ci[q] is None:
                ci[q] = add(j["c"][q], "c")
            pi[q] = [ci[q] if norm(part) == norm(j["c"][q]) else pi_by[(q, r)] if (q, r) in pi_by else add(part, "p") for r, part in enumerate(j["p"][q])]
        print(f"  {cut_ok}/{len(j['c'])} pieces cut from the sentences", flush=True)
        fn = f"{k}{'-r' + str(REDO[k]) if k in REDO else ''}.mp3"
        t = build(clips, os.path.join(OUT, fn))
        idx["texts"][k] = {"lang": lang, "file": f"{OUT}/{fn}", "s": [t[i] for i in si], "c": [t[i] for i in ci],
                           "p": [[t[i] for i in row] for row in pi], "at": int(time.time()), "clean": 1, "cut": CUT, **({"r": REDO[k]} if k in REDO else {})}
        json.dump(idx, open(os.path.join(OUT, "index.json"), "w"), ensure_ascii=False)
        NEW.add(k); newfiles.append(os.path.join(OUT, fn))
        done += 1
        print(f"recorded {k} ({len(clips)} clips) in {time.time()-t1:.0f}s", flush=True)
        record_says(poll=True)
        git_save(f"Diktat-Stimme: {j.get('title') or j['id']} ({lang}, {'Frau' if g=='f' else 'Mann'})", newfiles)
    print(f"{done} recorded in {time.time()-T0:.0f}s", flush=True)


def refresh():
    """latest state of the repository (other runners' recordings) and the newest list from the app"""
    global jobs
    subprocess.run(["git", "fetch", "-q"], check=False)
    subprocess.run(["git", "reset", "-q", "--hard", "@{u}"], check=False)
    say_sync()
    subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), "voice_jobs.py")], check=False,
                   stdout=subprocess.DEVNULL)
    jobs = load_jobs()


if SERVE and not os.environ.get("PL_NOGIT"):
    while time.time() - T0 < BUDGET:
        refresh()
        if jobs["jobs"] or jobs["words"] or [x for x in jobs["says"] if x["k"] not in SAID]:
            main()
        else:
            time.sleep(20)
    print("serve time over", flush=True)
else:
    main()

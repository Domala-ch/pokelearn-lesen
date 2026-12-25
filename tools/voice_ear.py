"""A second listener for the recordings: a small recogniser without a language model (NVIDIA FastConformer, CTC). It writes down what it hears
letter by letter, so it notices a missing first sound («deigt» for «steigt») that Whisper silently repairs."""
import re, unicodedata
import numpy as np

REPO = {"de": ("csukuangfj/sherpa-onnx-nemo-stt_de_fastconformer_hybrid_large_pc-int8", "tokens.txt"),
        "pt": ("csukuangfj/sherpa-onnx-nemo-stt_pt_fastconformer_hybrid_large_pc-int8", "tokens.txt"),
        "fr": ("OpenVoiceOS-Model-Exports/stt_fr_fastconformer_hybrid_large_pc_onnx", "vocab.txt"),
        "en": ("OpenVoiceOS-Model-Exports/stt_en_fastconformer_hybrid_large_pc_onnx", "vocab.txt")}
M = {}


def _load(l):
    import librosa, onnxruntime as ort
    from huggingface_hub import hf_hub_download
    repo, tok = REPO[l]
    so = ort.SessionOptions(); so.intra_op_num_threads = 2
    s = ort.InferenceSession(hf_hub_download(repo, "model.int8.onnx"), so, providers=["CPUExecutionProvider"])
    v = [x.rsplit(" ", 1)[0] for x in open(hf_hub_download(repo, tok), encoding="utf8").read().split("\n") if x]
    win = np.zeros(512); win[56:456] = np.hanning(400)
    return s, [x for x in v if x not in ("<blk>", "<blank>")], librosa.filters.mel(sr=16000, n_fft=512, n_mels=80, norm="slaney"), win


def hear(x, sr, lang):
    """what is really to be heard (lower case, no punctuation added)"""
    import librosa
    l = {"br": "pt"}.get(lang, lang)
    if l not in M:
        M[l] = _load(l)
    s, v, fb, win = M[l]
    a = librosa.resample(np.asarray(x, dtype=np.float32), orig_sr=sr, target_sr=16000)
    q = np.random.default_rng(0).normal(0, 1e-4, 4800).astype(np.float32)
    a = np.concatenate([q, a / (np.abs(a).max() + 1e-9) * 0.5, q])
    a = np.append(a[0], a[1:] - 0.97 * a[:-1])
    S = np.abs(librosa.stft(a, n_fft=512, hop_length=160, win_length=512, window=win, center=True, pad_mode="constant")) ** 2
    m = np.log(fb @ S + 2 ** -24)
    m = ((m - m.mean(1, keepdims=True)) / (m.std(1, ddof=1, keepdims=True) + 1e-5)).astype(np.float32)
    i = [y.name for y in s.get_inputs()]
    best = s.run(None, {i[0]: m[None], i[1]: np.array([m.shape[1]], np.int64)})[0][0].argmax(1)
    out, p = [], -1
    for t in best:
        if t != p and t < len(v):
            out.append(v[t])
        p = t
    return "".join(out).replace("▁", " ").strip()


SAME = {"de": [("ph", "f"), ("th", "t"), ("dt", "t"), ("v", "f"), ("ie", "i"), ("ih", "i"), ("ck", "k"), ("ä", "e"), ("ai", "ei"), ("äu", "eu"), ("y", "ü"), ("c", "k"), ("h", "")],
        "fr": [("ph", "f"), ("eau", "o"), ("au", "o"), ("ê", "e"), ("è", "e"), ("é", "e"), ("à", "a"), ("ç", "s"), ("qu", "k")],
        "en": [("ph", "f")],
        "pt": [("ç", "ss"), ("á", "a"), ("à", "a"), ("é", "e"), ("ê", "e"), ("ó", "o"), ("ô", "o"), ("õ", "o"), ("ã", "a"), ("â", "a"), ("í", "i"), ("ú", "u")]}


def fold(t, lang):
    """letters that sound the same count as the same"""
    t = re.sub(r"[^\w]", "", unicodedata.normalize("NFKC", t.lower()).replace("ß", "ss"))
    if lang == "de":      # «wird» ends like «Wirt», «Tag» like «Tak»
        t = re.sub(r"eiy$", "ei", t)
        t = t[:-1] + {"d": "t", "b": "p", "g": "k"}.get(t[-1:], t[-1:])
    if lang == "fr":      # commander, commandez, commandé are one sound
        t = re.sub(r"(er|ez|ée?s?)$", "e", t)
    for a, b in SAME[{"br": "pt"}.get(lang, lang)]:
        t = t.replace(a, b)
    return re.sub(r"(.)\1", r"\1", t)


def off(text, heard, lang):
    """share of letters that are wrong or missing (0 = exactly the text); a wrong beginning counts double"""
    a, b = fold(text, lang), fold(heard, lang)
    d = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        p, d[0] = d[0], i
        for j, y in enumerate(b, 1):
            p, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, p + (x != y))
    return min(1.0, (d[-1] + (a[:2] != b[:2])) / max(1, len(a)))

"""A third listener for the sentences of the language course: it writes down single sounds, not words. The other two know the language and
silently repair what they hear – «Was wist du heute lernen?» was «willst» for both of them. Here the consonants that are expected
(espeak) are compared with those that are heard (wav2vec2 phonemes). German, French and English only: in Portuguese the accents differ too much."""
import json, re
import numpy as np

CODES = {"de": "de", "fr": "fr-fr", "en": "en-gb"}
REPO = "facebook/wav2vec2-lv-60-espeak-cv-ft"
M = {}
# sounds that a listener may confuse count as one; vowels, r and h are not compared
SAME = {x: g.split()[0] for g in ("p b", "t d", "k ɡ g", "f v", "s z", "ʃ ʒ ç x χ", "m", "n ŋ ɲ", "l") for x in g.split()}
TWO = {"ts": "t s", "tʃ": "t ʃ", "dʒ": "t ʃ", "pf": "p f"}


def _load():
    import torch, espeakng_loader
    from transformers import Wav2Vec2ForCTC
    from huggingface_hub import hf_hub_download
    from phonemizer.backend.espeak.wrapper import EspeakWrapper
    EspeakWrapper.set_library(espeakng_loader.get_library_path())
    EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
    M["v"] = {i: s for s, i in json.load(open(hf_hub_download(REPO, "vocab.json"), encoding="utf8")).items()}
    M["m"] = Wav2Vec2ForCTC.from_pretrained(REPO).eval()
    M["b"] = {}


def heard(x, sr):
    import librosa, torch
    if "m" not in M:
        _load()
    a = librosa.resample(np.asarray(x, dtype=np.float32), orig_sr=sr, target_sr=16000)
    q = np.zeros(3200, dtype=np.float32)
    a = np.concatenate([q, a, q])
    a = (a - a.mean()) / (a.std() + 1e-7)
    with torch.no_grad():
        best = M["m"](torch.tensor(a)[None]).logits[0].argmax(-1).tolist()
    return [M["v"][t] for i, t in enumerate(best) if (not i or t != best[i - 1]) and M["v"][t] not in ("<pad>", "<s>", "</s>", "<unk>")]


def expected(text, lang):
    """the sounds of the text, word by word"""
    from phonemizer.backend import EspeakBackend
    from phonemizer.separator import Separator
    if "m" not in M:
        _load()
    if lang not in M["b"]:
        M["b"][lang] = EspeakBackend(CODES[lang], with_stress=False, language_switch="remove-flags")
    return [w.split() for w in M["b"][lang].phonemize([text], separator=Separator(phone=" ", word=" | "), strip=True)[0].split("|")]


def consonants(sounds):
    o = []
    for p in sounds:
        for q in TWO.get(p, p).split():
            c = SAME.get(q.replace("ː", ""))
            if c and (not o or o[-1] != c):
                o.append(c)
    return o


def swallowed(text, x, sr, lang):
    """(most consonants missing in one word, share of all consonants that is missing); (0, 0) where it cannot be judged"""
    if lang not in CODES:
        return 0, 0.0
    a = [(c, i) for i, w in enumerate(expected(text, lang)) for c in consonants(w)]
    b = consonants(heard(x, sr))
    n, m = len(a), len(b)
    D = [[i + j for j in range(m + 1)] for i in range(n + 1)]
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            D[i][j] = min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + 1.5 * (a[i - 1][0] != b[j - 1]))
    i, j, lost = n, m, []
    while i:
        wrong = j and a[i - 1][0] != b[j - 1]
        if j and D[i][j] == D[i - 1][j - 1] + 1.5 * wrong:
            if wrong:
                lost.append(a[i - 1][1])
            i, j = i - 1, j - 1
        elif D[i][j] == D[i - 1][j] + 1:
            # the same sound at the end of one word and the beginning of the next is spoken once («bist du»)
            if not (i < n and a[i][0] == a[i - 1][0]) and not (i > 1 and a[i - 2][0] == a[i - 1][0]):
                lost.append(a[i - 1][1])
            i -= 1
        else:
            j -= 1
    return max([lost.count(w) for w in set(lost)] or [0]), len(lost) / max(1, n)


VOWEL = re.compile(r"^[aeiouyɐɑɒæəɛɜɨɪɔøœʊʌʏãẽĩõũ]")


def lisbon(x, sr):
    """Brazilian Portuguese: how many times an s was spoken like «sch» before a consonant or at the end («goschta»), as in Lisbon"""
    h = heard(x, sr)
    return sum(1 for i, p in enumerate(h) if p in ("ʃ", "ʒ") and (i == len(h) - 1 or not (VOWEL.match(h[i + 1]) or h[i + 1] in ("j", "w", p))))

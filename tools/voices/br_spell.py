"""Brazilian spelling for the voice: the model reads «dia» and «leite» like a Portuguese; written «djia» and «leitchi» it says what Brazilians say."""
import re
def br(t, soft=False):
    D, T = ("d", "t") if soft else ("dj", "tch")
    def w(m):
        x = m.group(0); low = x.lower(); cap = x[0] != low[0]
        y = re.sub(r"d(?=[ií])", D, low); y = re.sub(r"(?<!s)t(?=[ií])", T, y) if not soft else y
        y = re.sub(r"(?<=[a-zà-ü])de(s?)$", lambda q: D + "i" + q.group(1), y); y = re.sub(r"(?<=[a-zà-ü])te(s?)$", lambda q: T + "i" + q.group(1), y)
        if low in ("de", "te"): y = low[0] + "i"      # alone, «dji» would be read like a word of its own
        return y[0].upper() + y[1:] if cap else y
    return re.sub(r"[A-Za-zÀ-ÿ]+", w, t)
def voiced(t):
    """«casa» with a soft s, for the takes in which the model is told «Spanish» (see voice_render.py)"""
    return re.sub(r"(?<=[aeiouáéíóúâêôãõ])s(?=[aeiouáéíóúâêôãõ])", "z", t)
if __name__ == "__main__":
    for s in ["Bom dia! De onde você é?", "Gosto de café com leite.", "Tiago tem vinte e sete anos.", "À noite eu estudo português.", "Muito prazer, até mais tarde!"]: print(br(s), "|", br(s, True))

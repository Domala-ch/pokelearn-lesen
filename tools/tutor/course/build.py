"""Builds tutor/course/<pair>.json from the hand-written lessons (<from>_<to>_a1.py).   python3 tools/tutor/course/build.py"""
import json, os, re, sys, glob
H = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(H, "../../../tutor/course"); os.makedirs(OUT, exist_ok=True)
bad = 0
for f in sorted(glob.glob(os.path.join(H, "*_a1.py"))):
    a, b = os.path.basename(f).split("_")[:2]; ns = {}; exec(open(f, encoding="utf-8").read(), ns); out = []
    for i, x in enumerate(ns["L"]):
        r = x["R"]; pr = lambda t: {"t": t[0], "n": t[1]}
        l = {"title": x["title"], "goal": x["goal"], "dialogue": {"scene": x["scene"], "lines": [{"who": w, "t": t, "n": n} for w, t, n in x["D"]]},
             "check": [{"q": q, "opts": o, "answer": c} for q, o, c in x["C"]], "vocab": [{"t": t, "n": n, "ex": e} for t, n, e in x["V"]],
             "grammar": {"title": x["G"]["title"], "explain": x["G"]["explain"], "pattern": [list(p) for p in x["G"]["pattern"]], "examples": [pr(e) for e in x["G"]["examples"]], "tip": x["G"]["tip"]},
             "exercises": x["E"], "write": {"task": x["W"][0], "model": x["W"][1]}, "shadow": [pr(s) for s in x["S"]],
             "roleplay": {"scene": r["scene"], "goals": r["goals"], "phrases": [pr(p) for p in r["phrases"]], "opener": r["opener"][0], "openerN": r["opener"][1], "openerHint": r["opener"][2], "turns": [{"t": t, "n": n, "hint": h} for t, n, h in r["T"]]}}
        # checks a machine can make
        e = lambda m: print(f"{a}-{b} {i+1}: {m}")
        for q in l["check"] + [z for z in l["exercises"] if z["type"] == "mc"]:
            if q["answer"] not in q["opts"] or len(set(q["opts"])) != len(q["opts"]): e(f"answer {q}"); bad += 1
        for z in l["exercises"]:
            if z["type"] in ("mc", "gap") and z["q"].count("___") != 1: e(f"gap {z['q']}"); bad += 1
            if z["type"] == "gap" and z["hint"].strip().lower() in [y.lower() for y in z["a"]]: e(f"hint {z}"); bad += 1
            if z["type"] == "fix" and z["q"] in z["a"]: e(f"fix {z}"); bad += 1
            if z["type"] == "order" and not 3 <= len(z["a"].split()) <= 10: e(f"order {z['a']}"); bad += 1
        if b != "de" and "ß" in json.dumps(l, ensure_ascii=False): e("ß"); bad += 1
        if len(l["exercises"]) != 7 or len(l["shadow"]) != 3 or len(l["roleplay"]["turns"]) != 5: e("size"); bad += 1
        for k in re.findall(r"[„“”\"]", " ".join([l["grammar"]["explain"], l["grammar"]["tip"]])): e("quotes"); bad += 1
        out.append(l)
    json.dump({"A1": out}, open(os.path.join(OUT, f"{a}-{b}.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":")); print(a, b, len(out), "lessons")
sys.exit(1 if bad else 0)

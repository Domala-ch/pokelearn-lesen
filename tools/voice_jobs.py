"""Finds dictations the app wants recorded and that have no recording yet.

The app publishes its upcoming dictations (text already split into sentences and
dictation pieces, plus the chosen voice) in a public gist file
`pokelearn-voice-jobs.json` of the repository owner. This script compares that list
with audio/v/index.json and writes the open jobs to jobs.json.
Output for GitHub Actions: todo=<number of open jobs>.
"""
import json, os, re, sys, urllib.request

OWNER = os.environ.get("PL_OWNER") or os.environ.get("GITHUB_REPOSITORY_OWNER", "Domala-ch")
FILE = "pokelearn-voice-jobs.json"
TOKEN = os.environ.get("GH_TOKEN", "")


def get(url):
    req = urllib.request.Request(url, headers={"Accept": "application/vnd.github+json", "User-Agent": "pokelearn-voice"})
    # the Actions token is not accepted for gist endpoints: gists are read without it (public data)
    if TOKEN and url.startswith("https://api.github.com/") and "/gists" not in url:
        req.add_header("Authorization", "Bearer " + TOKEN)
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()


CACHE = ".gist_raw"


def find_jobs():
    # once found, the gist is read through its «latest raw» address (no API rate limit while polling)
    if os.path.exists(CACHE):
        try:
            return json.loads(get(open(CACHE).read().strip() + "?t=" + str(int(__import__("time").time() // 20))))
        except Exception:
            os.remove(CACHE)
    for page in range(1, 6):
        lst = json.loads(get(f"https://api.github.com/users/{OWNER}/gists?per_page=100&page={page}"))
        for g in lst:
            f = (g.get("files") or {}).get(FILE)
            if f:
                latest = f"https://gist.githubusercontent.com/{OWNER}/{g['id']}/raw/{FILE}"
                open(CACHE, "w").write(latest)
                return json.loads(get(f["raw_url"]))
        if len(lst) < 100:
            break
    return None


def key(j):
    return f'{j["lang"]}-{j["v"]}-{j["id"]}-{j["h"]}'


def main():
    out = os.environ.get("GITHUB_OUTPUT")
    try:
        data = find_jobs()
    except Exception as e:
        print("gist not readable:", e)
        data = None
    idx = {"version": 1, "texts": {}, "punct": {}}
    if os.path.exists("audio/v/index.json"):
        idx = json.load(open("audio/v/index.json"))
    todo, seen = [], set()
    # recordings that turned out to be wrong: made again until their entry carries this number (the old one stays usable meanwhile)
    redo = json.load(open("audio/v/redo.json")) if os.path.exists("audio/v/redo.json") else {}
    # the app's own upcoming dictations first, then the built-in collection (both voices) as background work
    bank = json.load(open("audio/v/bank-jobs.json")) if os.path.exists("audio/v/bank-jobs.json") else {"jobs": [], "punct": {}}
    punct = dict(bank.get("punct", {})); punct.update((data or {}).get("punct", {}))
    bank_keys = {key(j) for j in bank.get("jobs", [])}
    for j in ((data or {}).get("jobs", []) + bank.get("jobs", [])):
            if key(j) in seen:
                continue
            seen.add(key(j))
            if j.get("lang") not in ("de", "fr", "en") or j.get("v") not in ("f", "m"):
                continue
            # recordings made with an older cutting method are recorded again (the old one stays usable meanwhile):
            # cut 3 (pieces only cut in real pauses) for the built-in texts and for texts of app versions with chunking c5+;
            # older app versions keep their cut-2 recordings (their texts get new keys with the next app version anyway)
            try:
                cv = int(str(j.get("cv", "c4"))[1:])
            except ValueError:
                cv = 4
            need = 3 if key(j) in bank_keys or cv >= 5 else 2
            if key(j) in idx["texts"] and idx["texts"][key(j)].get("cut", 0) >= need and idx["texts"][key(j)].get("r", 0) >= redo.get(key(j), 0):
                continue
            todo.append(j)
    # single words and short phrases for the speaker buttons
    have = idx.get("words", {})
    # the app's words first, then every word of the built-in reading texts (both voices) as background work
    bankw = json.load(open("audio/v/bank-words.json")).get("words", []) if os.path.exists("audio/v/bank-words.json") else []
    words, wseen = [], set()
    # until 25 Dec a filter against breaths took the «s» of «St…» and «Sp…» for one (and now and then a soft first word). The built-in
    # recordings were checked one by one (redo.json); the family's own words and sentences that begin like this are simply made again once
    known = {w["k"] for w in bankw} | {x["k"] for x in (json.load(open("audio/v/bank-says.json")).get("items", []) if os.path.exists("audio/v/bank-says.json") else [])}
    own = [x for x in (data or {}).get("words", []) + [y for d in ((data or {}).get("says") or {}).values() for y in (d.get("items") or [])] if x.get("k")]
    for x in own:
        if x["k"] not in known and re.match(r"(s[tpkqc]|das\b|ich\b|die\b|der\b)", str(x.get("t", "")).strip().lower()):
            redo.setdefault(x["k"], 1)
    for w in (data or {}).get("words", []) + bankw:
        if w.get("lang") in ("de", "fr", "en") and w.get("v") in ("f", "m") and (w.get("k") not in have or have[w["k"]].get("r", 0) < redo.get(w["k"], 0)) and w.get("k") not in wseen:
            wseen.add(w["k"]); words.append(w)
    # the language course: stretches in one language each (tutor/src/02-core.js, sayJobs). Every device of the family has its own list;
    # the newest first, then the tutor's fixed lines in all languages. Recordings lie on the branch «stimme» (SAYDIR/t/index.json).
    says, sseen = [], set()
    sidx = os.path.join(os.environ.get("SAYDIR", "../stimme"), "t", "index.json")
    sj = json.load(open(sidx)) if os.path.exists(sidx) else {}
    done, again = sj.get("k", {}), sj.get("r", {})
    lists = sorted(((data or {}).get("says") or {}).values(), key=lambda d: -(d.get("at") or 0))
    banks = json.load(open("audio/v/bank-says.json")).get("items", []) if os.path.exists("audio/v/bank-says.json") else []
    want = [x for d in lists for x in (d.get("items") or [])][:2000]
    for x in want + banks:
        k, t = str(x.get("k", "")), str(x.get("t", "")).strip()
        if not re.fullmatch(r"(de|fr|en|pt|br)-[fm]-[a-z0-9]{3,14}", k) or not t or len(t) > 260 or k in sseen:
            continue
        sseen.add(k)
        if k not in done or again.get(k, 0) < redo.get(k, 0):
            says.append({"k": k, "lang": k[:2], "v": k[3], "t": t})
    json.dump({"punct": punct, "jobs": todo, "words": words, "says": says, "redo": redo, "saywant": [x.get("k") for x in want + banks]}, open("jobs.json", "w"), ensure_ascii=False)
    print(f"{len(todo)} dictation(s) and {len(words)} word(s) and {len(says)} sentence(s) of the language course to record", [key(j) for j in todo][:10])
    if out:
        with open(out, "a") as f:
            f.write(f"todo={len(todo) + len(words) + len(says)}\n")


if __name__ == "__main__":
    main()

# Second opinion at a stop: does a stronger CTC model hear the expected word or the word Vosk heard? (free start and end: every frame is scored against its best token)
import numpy as np,json,sys,onnxruntime as o,sentencepiece as sp,glob,librosa,time,os
from bench1 import load
H="/root/.cache/huggingface/hub/";WH=sys.argv[1]
if WH=="ci": P=glob.glob(H+"models--neongeckocom*/snapshots/*/onnx/")[0];mf=P+"model.onnx";K=sp.SentencePieceProcessor(P+"tokenizer.spm");enc=lambda s:[K.encode(s)];V=K.get_piece_size()
else:
    P=glob.glob(H+"models--csukuangfj--sherpa-onnx-nemo-stt_de_fast*/snapshots/*/")[0];mf=P+"model.int8.onnx";T={};[T.__setitem__(l.rsplit(" ",1)[0],int(l.rsplit(" ",1)[1])) for l in open(P+"tokens.txt").read().split("\n") if " " in l];V=1024
    # greedy-longest split is not the training split; take the split with the fewest pieces
    def split(w):
        w="▁"+w;n=len(w);B=[(0,[])]+[None]*n
        for i in range(1,n+1):
            for j in range(max(0,i-10),i):
                if B[j] and w[j:i] in T and (B[i] is None or B[j][0]+1<B[i][0]): B[i]=(B[j][0]+1,B[j][1]+[T[w[j:i]]])
        return B[n][1] if B[n] else None
    def enc(s):
        out=[[]]
        for w in s.split():
            c=[x for x in {tuple(split(w) or ()),tuple(split(w[0].upper()+w[1:]) or ())} if x];out=[a+list(x) for a in out for x in c]
        return out
mf=os.environ.get("MF",mf);so=o.SessionOptions();so.intra_op_num_threads=1;M=o.InferenceSession(mf,so,providers=["CPUExecutionProvider"])
FB=librosa.filters.mel(sr=16000,n_fft=512,n_mels=80,norm="slaney");WIN=np.zeros(512);WIN[56:456]=np.hanning(400)
def feats(a):
    a=np.append(a[0],a[1:]-.97*a[:-1]);S=np.abs(librosa.stft(np.pad(a,0),n_fft=512,hop_length=160,win_length=512,window=WIN,center=True,pad_mode="constant"))**2
    m=np.log(FB@S+2**-24);return ((m-m.mean(1,keepdims=True))/(m.std(1,ddof=1,keepdims=True)+1e-5)).astype(np.float32)
def logp(a):
    f=feats(a);return M.run(None,{"audio_signal":f[None],"length":np.array([f.shape[1]],np.int64)})[0][0]
def score(L,toks):
    # Viterbi CTC, frames relative to the best token; start and end free. returns best score
    T_,_=L.shape;R=L-L.max(1,keepdims=True);y=[V]
    for t in toks:y+=[t,V]
    n=len(y);d=np.full(n,-1e9);best=-1e9
    for t in range(T_):
        e=np.full(n,-1e9)
        for s in range(n):
            b=d[s]
            if s>0:b=max(b,d[s-1])
            if s>1 and y[s]!=V and y[s]!=y[s-2]:b=max(b,d[s-2])
            if s<2:b=max(b,0.0)      # free start
            e[s]=b+R[t,y[s]]
        d=e;best=max(best,d[-1],d[-2])
    return best
def llr(L,pre,e,h,post=""):
    def f(w):
        v={w,w.replace("ss","ß")};K_=[k for q in v for k in enc((pre+" "+q).strip()) if len(k)];return max((score(L,k) for k in K_),default=None)
    a,b=f(e),f(h);llr.a=a;return 0.0 if a is None or b is None else a-b
if __name__=="__main__":
    D=json.load(open(sys.argv[2]));cond=sys.argv[3];out=[];T0=time.time();n=0;C={}
    for x in D:
        for ev in x["evs"]:
            i,h=ev["idx"],ev["heard"]
            if not h or h=="xxunkxx" or x["E"][i] in x["oov"]: continue
            f=x["f"]
            if f not in C:
                cf=f"cache/{cond}_{f}.npy";C[f]=np.load(cf) if os.path.exists(cf) else load(f,cond)
            a=C[f];t1=ev["t"]+float(os.environ.get("AFTER","0.1"));t0=max(0,t1-float(os.environ.get("LEN","3.5")));s=time.time();L=logp(a[int(t0*16000):int(t1*16000)]);n+=time.time()-s
            CR=float(os.environ.get("CROP","0"));L=L[-int(CR/.08):] if CR else L
            r=llr(L,"" if os.environ.get("NOPRE") else x["E"][i-1] if i else "",x["E"][i],h.lower() if WH=="ci" else h)
            out.append(dict(kind=x["kind"],e=x["E"][i],h=h,at=int(x["kind"]!="correct" and abs(i-x["p"])<=0),a=None if llr.a is None else round(float(llr.a),1),r=round(float(r),2),o=ev.get("out")))
    json.dump(out,open(sys.argv[4],"w"));N={k:sum(1 for x in D if x["kind"]==k) for k in("correct","closed","near","gross")}
    fs=[q for q in out if q["kind"]=="correct"];print(WH,cond,"events",len(out),"model ms/event",round(n/len(out)*1000),"false stops",len(fs))
    for th in(0,1,2,3,4,6,8): print(f" cancel if LLR>{th}: false stops left {sum(q['r']<=th for q in fs)}/{len(fs)} | true stops lost "+" ".join(f"{k} {sum(q['r']>th for q in out if q['kind']==k and q['at'])}/{sum(1 for q in out if q['kind']==k and q['at'])}" for k in("closed","near","gross","omit")))

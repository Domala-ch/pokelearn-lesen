import sys,time,json,os,torch,numpy as np,soundfile as sf
from qwen_tts import Qwen3TTSModel
P=sys.argv[1];os.makedirs("out",exist_ok=True);torch.set_num_threads(4);V="tools/voices/";RT=json.load(open(V+"reftext.json"))
PT=["Bom dia! Hoje vamos aprender a pedir um café.","A minha tia vive em Lisboa há vinte e dois anos.","De manhã, o Tiago bebe leite e come pão com manteiga.","Onde fica a estação de comboios, por favor?","Gostas de estudar com os teus amigos?","As crianças estão na escola desde as oito da manhã."]
MIX=["Mit «ser» sagst du, wer jemand ist, und mit «estar», wie es jemandem gerade geht.","Wenn du dich vorstellst, sagst du «Eu chamo-me Tiago», oder kürzer «Sou o Tiago».","Vor männlichen Wörtern steht «o», zum Beispiel «o café», vor weiblichen steht «a», zum Beispiel «a cidade»."]
SEG=["ser","estar","Eu chamo-me Tiago","Sou o Tiago","o","o café","a cidade"]
REF="Todas as quartas-feiras vamos à piscina. Ponho o fato de banho, uma toalha e uma garrafa de água na mochila."
base=lambda:Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-Base",device_map="cpu",dtype=torch.float32)
def go(m,p,t,lang,fn,seed=1234):
    torch.manual_seed(seed);t0=time.time();w,sr=m.generate_voice_clone(text=t,language=lang,voice_clone_prompt=p);sf.write("out/"+fn+".wav",w[0],sr);print(fn,round(len(w[0])/sr,1),"s in",round(time.time()-t0,1),flush=True)
if P in("clone","mix"):
    M=base();pr=lambda g,x:M.create_voice_clone_prompt(ref_audio=V+g+".wav",ref_text=RT[g[:2]],x_vector_only_mode=x)
    if P=="clone":
        for g in("de_f","de_m"):
            for x in(True,False):
                p=pr(g,x)
                for i,t in enumerate(PT): go(M,p,t,"Portuguese",f"{g}-{'x' if x else 'i'}_{i}")
    else:
        for x in(False,True):
            p=pr("de_f",x);n='x' if x else 'i'
            for i,t in enumerate(MIX):
                for L in("Auto","German"): go(M,p,t,L,f"mix-{n}-{L}_{i}")
        for i,t in enumerate(SEG): go(M,pr("de_f",True),t+".","Portuguese",f"seg-x_{i}")
else:
    g=P[-1];D=Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",device_map="cpu",dtype=torch.float32)
    who="a warm, gentle and cheerful young woman in her late twenties with a soft, smiling voice" if g=="f" else "a warm, calm and friendly man in his thirties with a gentle, smiling voice"
    I={"A":f"{who}. Native speaker of European Portuguese from Lisbon, Portugal, with a clear standard Lisbon accent, not Brazilian. Reads to a learner: friendly, natural, every word clearly articulated, moderate pace.",
       "B":f"Uma voz portuguesa de Portugal, sotaque de Lisboa (português europeu, não brasileiro): {'uma mulher jovem, calorosa e simpática' if g=='f' else 'um homem de trinta anos, calmo e simpático'}, a falar com naturalidade e clareza, ritmo moderado.",
       "C":f"{who}, a Portuguese television presenter from Lisbon speaking European Portuguese with strongly reduced unstressed vowels, clear and natural."}
    R=[]
    for k,ins in I.items():
        for seed in(7,21,33):
            torch.manual_seed(seed);w,sr=D.generate_voice_design(text=REF,language="Portuguese",instruct=ins);n=f"ref-{g}-{k}{seed}";sf.write("out/"+n+".wav",w[0],sr);R.append(n);print(n,round(len(w[0])/sr,1),flush=True)
    del D;import gc;gc.collect();M=base()
    for n in R:
        p=M.create_voice_clone_prompt(ref_audio="out/"+n+".wav",ref_text=REF,x_vector_only_mode=False)
        for i in(1,2,3): go(M,p,PT[i],"Portuguese",f"{n}_{i}")

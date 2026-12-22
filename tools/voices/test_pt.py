import sys,time,json,os,copy,gc,torch,numpy as np,soundfile as sf
from qwen_tts import Qwen3TTSModel
P=sys.argv[1];g=P[0];k=P[1];os.makedirs("out",exist_ok=True);torch.set_num_threads(4);V="tools/voices/";RT=json.load(open(V+"reftext.json"))
T=["Oi, tudo bem? Eu sou de São Paulo.","Bom dia! De onde você é?","De manhã eu tomo leite e como pão com manteiga.","Minha amiga é brasileira.","Eu me chamo Tiago.","Ele é meu irmão.","amiga.","você.","Como você se chama?"]
REF="Oi, gente! Todo dia de manhã eu tomo café com leite, como pão de queijo e depois vou de bicicleta até a cidade. É muito legal!"
who={"f":"a warm, gentle and cheerful young woman in her late twenties with a soft, smiling voice","m":"a warm, calm and friendly man in his thirties with a gentle, smiling voice"}[g]
I={"A":f"{who}. Native speaker of Brazilian Portuguese from São Paulo, Brazil, with a clear standard São Paulo accent. Reads to a learner: friendly, natural, every word clearly articulated, moderate pace.",
"B":"Uma voz brasileira de São Paulo, português do Brasil: "+("uma mulher jovem, calorosa e simpática" if g=="f" else "um homem de trinta anos, calmo e simpático")+", falando com naturalidade e clareza, ritmo moderado."}[k]
D=Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign",device_map="cpu",dtype=torch.float32);R=[]
for seed in(7,21):
    torch.manual_seed(seed);w,sr=D.generate_voice_design(text=REF,language="Portuguese",instruct=I);n=f"ref-{g}{k}{seed}";sf.write("out/"+n+".wav",w[0],sr);R.append(n);print(n,round(len(w[0])/sr,1),flush=True)
del D;gc.collect();M=Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-Base",device_map="cpu",dtype=torch.float32)
de=M.create_voice_clone_prompt(ref_audio=V+f"de_{g}.wav",ref_text=RT["de"],x_vector_only_mode=True)[0]
for n in R:
    p=M.create_voice_clone_prompt(ref_audio="out/"+n+".wav",ref_text=REF,x_vector_only_mode=False);q=[copy.copy(p[0])];q[0].ref_spk_embedding=de.ref_spk_embedding
    for tag,pp in(("own",p),("mix",q)):
        torch.manual_seed(1234);t0=time.time();w,sr=M.generate_voice_clone(text=T,language=["Portuguese"]*len(T),voice_clone_prompt=pp*len(T))
        for i,x in enumerate(w): sf.write(f"out/{n}-{tag}_{i}.wav",x,sr)
        print(n,tag,round(sum(map(len,w))/sr,1),"s in",round(time.time()-t0),flush=True)

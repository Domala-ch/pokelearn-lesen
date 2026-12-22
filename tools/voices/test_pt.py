import sys,time,json,os,copy,torch,soundfile as sf
sys.path.insert(0,"tools/voices")
from br_spell import br
from qwen_tts import Qwen3TTSModel
n=sys.argv[1];g=n[4];os.makedirs("out",exist_ok=True);torch.set_num_threads(4);V="tools/voices/";RT=json.load(open(V+"reftext.json"))
T=["Bom dia! De onde você é?","Eu gosto de café com leite.","À noite eu estudo português.","Ele tem vinte e sete anos.","Muito prazer, até mais tarde!","Tiago está na cidade.","Onde fica a padaria?","Que horas são?","a noite","o irmão","Fica ao lado do banco.","Quanto custa esta blusa?"]
REF="Oi, gente! Todo dia de manhã eu tomo café com leite, como pão de queijo e depois vou de bicicleta até a cidade. É muito legal!"
M=Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-Base",device_map="cpu",dtype=torch.float32)
de=M.create_voice_clone_prompt(ref_audio=V+f"de_{g}.wav",ref_text=RT["de"],x_vector_only_mode=True)[0]
def P(t):
    q=copy.copy(M.create_voice_clone_prompt(ref_audio=V+"br/"+n+".wav",ref_text=t,x_vector_only_mode=False)[0]);q.ref_spk_embedding=de.ref_spk_embedding;return q
for tag,pp,tx in(("mixD",P(REF),[br(t) for t in T]),("mixS",P(REF),[br(t,True) for t in T]),("mixR",P(br(REF)),[br(t) for t in T]),("xD",de,[br(t) for t in T])):
    torch.manual_seed(1234);t0=time.time();w,sr=M.generate_voice_clone(text=tx,language=["Portuguese"]*len(T),voice_clone_prompt=[pp]*len(T))
    for i,x in enumerate(w): sf.write(f"out/{n}-{tag}_{i:02d}.wav",x,sr)
    print(n,tag,round(sum(map(len,w))/sr,1),"s in",round(time.time()-t0),flush=True)

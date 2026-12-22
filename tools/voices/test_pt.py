import sys,time,json,os,copy,re,torch,soundfile as sf
sys.path.insert(0,"tools/voices")
from br_spell import br
from qwen_tts import Qwen3TTSModel
n=sys.argv[1];g=n[4];os.makedirs("out",exist_ok=True);torch.set_num_threads(4);V="tools/voices/";RT=json.load(open(V+"reftext.json"))
T=["Eu gosto de café com leite.","À noite eu estudo português.","Ele tem vinte e sete anos.","Muito prazer, até mais tarde!","Tiago está na cidade.","Que horas são?","Quanto custa esta blusa?","Nós somos três irmãos.","Bom dia! Tudo bem?","A festa é às seis."]
REF="Oi, gente! Todo dia de manhã eu tomo café com leite, como pão de queijo e depois vou de bicicleta até a cidade. É muito legal!"
M=Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-Base",device_map="cpu",dtype=torch.float32)
de=M.create_voice_clone_prompt(ref_audio=V+f"de_{g}.wav",ref_text=RT["de"],x_vector_only_mode=True)[0]
p=copy.copy(M.create_voice_clone_prompt(ref_audio=V+"br/"+n+".wav",ref_text=REF,x_vector_only_mode=False)[0]);p.ref_spk_embedding=de.ref_spk_embedding
C="(?=[bcdfgpqtvm])"
def s1(t): return re.sub(r"(?<=[aeiouáéíóúâêôãõ])s\b","ss",re.sub("(?<=[aeiouáéíóúâêô])s"+C,"ss",t))
def s2(t): return re.sub(r"(?<=[aeiouáéíóúâêôãõ])s\b","ç",re.sub("(?<=[aeiouáéíóúâêô])s"+C,"ç",t))
for tag,f,l in(("ss",lambda t:s1(br(t)),"Portuguese"),("c",lambda t:s2(br(t)),"Portuguese"),("es",br,"Spanish"),("auto",br,"Auto")):
    torch.manual_seed(1234);t0=time.time();tx=[f(t) for t in T]
    try: w,sr=M.generate_voice_clone(text=tx,language=[l]*len(T),voice_clone_prompt=[p]*len(T))
    except Exception as e: print(tag,repr(e)[:200],flush=True);continue
    for i,x in enumerate(w): sf.write(f"out/{n}-{tag}_{i:02d}.wav",x,sr)
    print(n,tag,tx[:2],round(sum(map(len,w))/sr,1),"s in",round(time.time()-t0),flush=True)

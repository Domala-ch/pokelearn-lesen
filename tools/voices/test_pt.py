import sys,time,json,os,copy,re,torch,soundfile as sf
sys.path.insert(0,"tools/voices")
from br_spell import br
from qwen_tts import Qwen3TTSModel
n=sys.argv[1];g=n[4];os.makedirs("out",exist_ok=True);torch.set_num_threads(3);V="tools/voices/";RT=json.load(open(V+"reftext.json"))
T=["Você gosta de queijo?","Hoje eu trabalho em casa.","O que você deseja?","A minha mãe se chama Rosa.","Tem uma padaria na rua?","Que horas são agora?","Vire à direita, por favor.","Eu gosto de jogar tênis.","A gente vai à praia amanhã.","Que legal! Muito obrigada.","Esta camisa é azul.","No sábado eu visitei o meu pai.","Quero um pão de queijo.","Cinquenta reais.","depois","longe"]
REF="Oi, gente! Todo dia de manhã eu tomo café com leite, como pão de queijo e depois vou de bicicleta até a cidade. É muito legal!"
M=Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-Base",device_map="cpu",dtype=torch.float32)
de=M.create_voice_clone_prompt(ref_audio=V+f"de_{g}.wav",ref_text=RT["de"],x_vector_only_mode=True)[0]
p=copy.copy(M.create_voice_clone_prompt(ref_audio=V+"br/"+n+".wav",ref_text=REF,x_vector_only_mode=False)[0]);p.ref_spk_embedding=de.ref_spk_embedding
sys.path.insert(0,"tools/voices")
def z(t): return re.sub(r"(?<=[aeiouáéíóúâêôãõ])s(?=[aeiouáéíóúâêôãõ])","z",t)
def zj(t): return re.sub(r"(?<![a-zà-ÿ])r","rr",z(t))
import subprocess
tx={"es":br,"ez":lambda t:z(br(t))}
for a in(0,8):
    for tag,l in(("es","Spanish"),("ez","Spanish")):
        torch.manual_seed(1234);t0=time.time();X=[tx[tag](t) for t in T[a:a+8]]
        w,sr=M.generate_voice_clone(text=X,language=[l]*8,voice_clone_prompt=[p]*8,max_new_tokens=110)
        for i,x in enumerate(w): sf.write(f"out/{n}-{tag}_{a+i:02d}.wav",x,sr)
        print(n,tag,X[:2],round(sum(map(len,w))/sr,1),"s in",round(time.time()-t0),flush=True)
        subprocess.run('git config user.name pokelearn-bot; git config user.email pokelearn-bot@users.noreply.github.com; git add -f out; git commit -qm Test-Aufnahmen; git push -qf origin HEAD:refs/heads/stimm-br-j-'+n,shell=True)

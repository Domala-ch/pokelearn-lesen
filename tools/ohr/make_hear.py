"""The models of ohr/hear.js: NVIDIA FastConformer Hybrid Large pc (CTC branch), CC BY 4.0, with 4-bit weights for the browser.
MatMul weights 4 bit, pointwise convolutions as 4-bit MatMul too, the rest int8.   python3 tools/ohr/make_hear.py pt|de|fr|en
Needs onnx, onnx_ir, onnxruntime and the ONNX exports in the Hugging Face cache:
  csukuangfj/sherpa-onnx-nemo-stt_{pt,de}_fastconformer_hybrid_large_pc, OpenVoiceOS-Model-Exports/stt_{fr,en}_fastconformer_hybrid_large_pc_onnx"""
import logging;logging.disable(logging.WARNING)
import sys,glob,json,onnx,numpy as np,os,collections,onnxruntime as o
from onnx import numpy_helper as nh,helper as h
from onnxruntime.quantization.matmul_nbits_quantizer import MatMulNBitsQuantizer,DefaultWeightOnlyQuantConfig
H="/root/.cache/huggingface/hub/";l=sys.argv[1];OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),"../../ohr/hear");os.makedirs(OUT,exist_ok=True);BITS=int(os.environ.get("BITS","4"));BLK=int(os.environ.get("BLK","32"))
src={"pt":H+"models--csukuangfj--sherpa-onnx-nemo-stt_pt_fastconformer_hybrid_large_pc/snapshots/*/model.onnx","de":H+"models--csukuangfj--sherpa-onnx-nemo-stt_de_fastconformer_hybrid_large_pc/snapshots/*/model.onnx","fr":H+"models--OpenVoiceOS-Model-Exports--stt_fr_fast*/snapshots/*/model.onnx","en":H+"models--OpenVoiceOS-Model-Exports--stt_en_fastconformer_hybrid*/snapshots/*/model.onnx"}[l]
p=glob.glob(src)[0];so=o.SessionOptions();so.graph_optimization_level=o.GraphOptimizationLevel.ORT_ENABLE_BASIC;so.optimized_model_filepath=f"/tmp/{l}_opt.onnx";so.add_session_config_entry("session.optimized_model_external_initializers_file_name","") if 0 else None
o.InferenceSession(p,so,providers=["CPUExecutionProvider"]);m=onnx.load(f"/tmp/{l}_opt.onnx");g=m.graph
print(collections.Counter(n.op_type for n in g.node).most_common(14))
I={i.name:i for i in g.initializer};use=collections.Counter(x for n in g.node for x in n.input);nodes=[];k=0
for n in g.node:
    if n.op_type=="Conv" and n.input[1] in I and use[n.input[1]]==1:
        w=I[n.input[1]];a={x.name:h.get_attribute_value(x) for x in n.attribute}
        if len(w.dims)==3 and w.dims[2]==1 and a.get("group",1)==1 and a.get("strides",[1])==[1] and sum(a.get("pads",[0]))==0 and w.dims[1]>=64:
            W=nh.to_array(w)[:,:,0].T;nm=n.output[0].replace("/","_")+f"_pw{k}";k+=1   # [in,out]
            g.initializer.remove(w);wi=nh.from_array(W.astype(np.float32),nm+"_W");g.initializer.append(wi)
            nodes+=[h.make_node("Transpose",[n.input[0]],[nm+"_t"],perm=[0,2,1],name=nm+"_T1"),h.make_node("MatMul",[nm+"_t",nm+"_W"],[nm+"_m"],name=nm+"_MM")]
            last=nm+"_m"
            if len(n.input)>2 and n.input[2]: nodes.append(h.make_node("Add",[last,n.input[2]],[nm+"_a"],name=nm+"_A"));last=nm+"_a"
            nodes.append(h.make_node("Transpose",[last],[n.output[0]],perm=[0,2,1],name=nm+"_T2"));continue
    nodes.append(n)
del g.node[:];g.node.extend(nodes);print("pointwise convolutions rewritten:",k)
if BITS:
    q=MatMulNBitsQuantizer(m,bits=BITS,block_size=BLK,is_symmetric=True,accuracy_level=4);q.process();m=q.model.model;g=m.graph
# what is left in float and large: int8 per channel
new=[];NB={x for n in g.node if n.op_type=='MatMulNBits' for x in n.input}
for t in list(g.initializer):
    a=nh.to_array(t)
    if t.name in NB or a.dtype!=np.float32 or a.size<20000 or a.ndim<2: continue
    r=tuple(range(1,a.ndim));s=np.abs(a).max(r)/127;s[s==0]=1e-8;b=np.clip(np.round(a/s.reshape([-1]+[1]*(a.ndim-1))),-127,127).astype(np.int8);nm=t.name;g.initializer.remove(t)
    g.initializer.extend([nh.from_array(b,nm+"_q"),nh.from_array(s.astype(np.float32),nm+"_s"),nh.from_array(np.zeros(a.shape[0],np.int8),nm+"_z")]);new.append(h.make_node("DequantizeLinear",[nm+"_q",nm+"_s",nm+"_z"],[nm],axis=0,name=nm+"_dq"))
for n in new:g.node.insert(0,n)
print("int8:",len(new),sorted(((round(sum(np.prod(i.dims) for i in g.initializer if i.data_type==d)/1e6,1),d) for d in {i.data_type for i in g.initializer}),reverse=True))
# graph and weights in two files: the browser copies the weights only once
for e in("onnx","bin"):
    if os.path.exists(f"{OUT}/{l}.{e}"): os.remove(f"{OUT}/{l}.{e}")
onnx.save_model(m,f"{OUT}/{l}.onnx",save_as_external_data=True,all_tensors_to_one_file=True,location=f"{l}.bin",size_threshold=1024)
d=os.path.dirname(p);tf=[x for x in(d+"/tokens.txt",d+"/vocab.txt") if os.path.exists(x)][0]
v=[x.rsplit(" ",1)[0] for x in open(tf).read().split("\n") if x];v=[x for x in v if x not in("<blk>","<blank>")]
json.dump({"uni":l!="pt","size":os.path.getsize(f"{OUT}/{l}.bin"),"v":v},open(f"{OUT}/{l}.json","w"),ensure_ascii=False,separators=(",",":"))
print(l,len(v),"pieces",os.path.getsize(f"{OUT}/{l}.bin")/1e6,"MB")

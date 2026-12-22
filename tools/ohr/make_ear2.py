# Builds ohr/ear2.onnx (int8 weights) from the published Citrinet model. Needs: pip install onnx onnxruntime huggingface_hub; the model
# neongeckocom/stt_de_citrinet_512_gamma_0_25 in the Hugging Face cache. Result: w8.onnx in the current folder.
import onnx,glob,numpy as np,onnxruntime as o,os
from onnx import numpy_helper as nh,helper as h
p=glob.glob("/root/.cache/huggingface/hub/models--neongeckocom*/snapshots/*/onnx/model.onnx")[0]
so=o.SessionOptions();so.graph_optimization_level=o.GraphOptimizationLevel.ORT_ENABLE_BASIC;so.optimized_model_filepath="opt.onnx";o.InferenceSession(p,so,providers=["CPUExecutionProvider"])
m=onnx.load("opt.onnx");g=m.graph;use={}
for n in g.node:
    for k,i in enumerate(n.input): use.setdefault(i,[]).append((n,k))
new=[];nodes=[];q=0
for t in list(g.initializer):
    a=nh.to_array(t)
    if a.dtype!=np.float32 or a.size<4096 or a.ndim<2: continue
    ax=0;r=tuple(i for i in range(a.ndim) if i!=ax);s=np.abs(a).max(r)/127;s[s==0]=1e-8;sh=[-1]+[1]*(a.ndim-1)
    b=np.clip(np.round(a/s.reshape(sh)),-127,127).astype(np.int8);nm=t.name;g.initializer.remove(t);q+=a.size
    g.initializer.extend([nh.from_array(b,nm+"_q"),nh.from_array(s.astype(np.float32),nm+"_s"),nh.from_array(np.zeros(a.shape[0],np.int8),nm+"_z")])
    nodes.append(h.make_node("DequantizeLinear",[nm+"_q",nm+"_s",nm+"_z"],[nm],axis=0,name=nm+"_dq"))
for n in reversed(nodes): g.node.insert(0,n)
onnx.save(m,"w8.onnx");print(q/1e6,os.path.getsize("w8.onnx")/1e6,len(g.node),m.opset_import)

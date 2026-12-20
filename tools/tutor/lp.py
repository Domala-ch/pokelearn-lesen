# LivePortrait (MIT) on the CPU through its ONNX models: one portrait in, the same face with another expression out.
import numpy as np, cv2, onnxruntime as ort, os
D=os.path.dirname(os.path.abspath(__file__))
so=ort.SessionOptions(); so.intra_op_num_threads=2
def S(f): return ort.InferenceSession(f"{D}/lp/{f}.onnx",so,providers=["CPUExecutionProvider"])
_m={}
def M(n):
    if n not in _m: _m[n]=S(n)
    return _m[n]
def rot(p,y,r):
    p,y,r=[np.deg2rad(v) for v in (p,y,r)]
    rx=np.array([[1,0,0],[0,np.cos(p),-np.sin(p)],[0,np.sin(p),np.cos(p)]]); ry=np.array([[np.cos(y),0,np.sin(y)],[0,1,0],[-np.sin(y),0,np.cos(y)]]); rz=np.array([[np.cos(r),-np.sin(r),0],[np.sin(r),np.cos(r),0],[0,0,1]])
    return (rz@ry@rx).T.astype(np.float32)
def deg(v):
    v=v-v.max(); e=np.exp(v); e/=e.sum(); return float((e*np.arange(66)).sum()*3-97.5)
def expr(eyes=0,eyebrow=0,pupil_x=0,pupil_y=0,aaa=0,eee=0,woo=0,smile=0):
    # the expression sliders of ComfyUI-AdvancedLivePortrait (which implicit key point moves how far)
    e=np.zeros((1,21,3),np.float32)
    e[0,20,1]+=smile*-0.01; e[0,14,1]+=smile*-0.02; e[0,17,1]+=smile*0.0065; e[0,17,2]+=smile*0.003; e[0,13,1]+=smile*-0.00275; e[0,16,1]+=smile*-0.00275; e[0,3,1]+=smile*-0.0035; e[0,7,1]+=smile*-0.0035
    e[0,19,1]+=aaa*0.001; e[0,19,2]+=aaa*0.0001; e[0,17,1]+=aaa*-0.0001
    e[0,20,2]+=eee*-0.001; e[0,20,1]+=eee*-0.001; e[0,14,1]+=eee*-0.001
    e[0,14,1]+=woo*0.001; e[0,3,1]+=woo*-0.0005; e[0,7,1]+=woo*-0.0005; e[0,17,2]+=woo*-0.0005
    if pupil_x>0: e[0,11,0]+=pupil_x*0.0007; e[0,15,0]+=pupil_x*0.001
    else: e[0,11,0]+=pupil_x*0.001; e[0,15,0]+=pupil_x*0.0007
    e[0,11,1]+=pupil_y*-0.001; e[0,15,1]+=pupil_y*-0.001; eyes-=pupil_y/2.
    e[0,11,1]+=eyes*-0.001; e[0,13,1]+=eyes*0.0003; e[0,15,1]+=eyes*-0.001; e[0,16,1]+=eyes*0.0003; e[0,1,1]+=eyes*-0.00025; e[0,2,1]+=eyes*0.00025
    if eyebrow>0: e[0,1,1]+=eyebrow*0.001; e[0,2,1]+=eyebrow*-0.001
    else: e[0,1,0]+=eyebrow*-0.001; e[0,2,0]+=eyebrow*0.001; e[0,1,1]+=eyebrow*0.0003; e[0,2,1]+=eyebrow*-0.0003
    return e
class Face:
    def __init__(s,crop):                       # crop: RGB uint8, square (the face with hair and shoulders)
        x=(cv2.resize(crop,(256,256),interpolation=cv2.INTER_AREA).astype(np.float32)/255).transpose(2,0,1)[None]
        s.f=M("appearance_feature_extractor").run(None,{"img":x})[0]
        pitch,yaw,roll,t,ex,scale,kp=M("motion_extractor").run(None,{"img":x})
        s.pose=(deg(pitch[0]),deg(yaw[0]),deg(roll[0])); s.t=t.copy(); s.t[0,2]=0; s.exp=ex.reshape(1,21,3); s.scale=float(scale[0,0]); s.kp=kp.reshape(1,21,3)
        s.R=rot(*s.pose); s.xs=(s.scale*(s.kp@s.R+s.exp)+s.t[:,None,:]).astype(np.float32)
    def render(s,e=None,dpose=(0,0,0),stitch=False):
        if e is None and dpose==(0,0,0): xd=s.xs.copy()
        else:
            R=rot(*(a+b for a,b in zip(s.pose,dpose))); E=np.zeros((1,21,3),np.float32) if e is None else e
            xd=(s.scale*(s.kp@R+s.exp+E@R)+s.t[:,None,:]).astype(np.float32)
        if stitch:
            d=M("stitching").run(None,{"input":np.concatenate([s.xs.reshape(1,-1),xd.reshape(1,-1)],1)})[0]
            xd=xd+d[:,:63].reshape(1,21,3); xd[...,:2]+=d[:,63:65].reshape(1,1,2)
        o=M("warping_spade-cpu").run(None,{"feature_3d":s.f,"kp_driving":xd,"kp_source":s.xs})[0][0]
        return (np.clip(o.transpose(1,2,0),0,1)*255).astype(np.uint8)
def crop_rect(box,k=2.0,up=0.05):
    # box: the face (x, y, width, height) from brows to chin, cheek to cheek; the crop also holds hair and shoulders
    x,y,w,h=box; side=int(round(k*w)); cx=x+w/2; cy=y+h/2+up*side
    return int(round(cx-side/2)),int(round(cy-side/2)),side
def take(rgb,rect):
    x,y,s=rect; H,W=rgb.shape[:2]; pad=max(0,-x,-y,x+s-W,y+s-H)
    if pad: rgb=cv2.copyMakeBorder(rgb,pad,pad,pad,pad,cv2.BORDER_REPLICATE); x+=pad; y+=pad
    return rgb[y:y+s,x:x+s].copy()

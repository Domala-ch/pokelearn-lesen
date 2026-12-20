#!/bin/sh
# one synthetic portrait per seed (Realistic Vision 5.1 + LCM, on the CPU)
cd "$(dirname "$0")"   # expects ./sdcpp (stable-diffusion.cpp, built) and ./models (rv51, lcm, vae)
P="RAW photo, head and shoulders portrait of a friendly 34 year old woman, natural face, shoulder-length dark brown hair tucked behind the ears, gentle closed-mouth smile, lips closed, looking straight into the camera, frontal view, head centered, soft daylight from a window, plain light grey wall background, simple heather grey sweater, natural skin texture, 85mm portrait lens, f/2.8, photorealistic, high detail <lora:lcm:1>"
N="open mouth, teeth, cartoon, 3d render, cgi, painting, drawing, deformed, blurry, watermark, text, glasses, hat, earrings, hands"
for s in "$@"; do
  ./sdcpp/build/bin/sd-cli -m models/rv51.safetensors --vae models/vae.safetensors --lora-model-dir models -p "$P" -n "$N" --sampling-method lcm --steps 8 --cfg-scale ${CFG:-1.0} -W 512 -H 640 -s $s -t 2 -o out/p$s.png 2>&1 | grep -E "completed in|save result|rror" | tail -4
done
echo GEN-DONE

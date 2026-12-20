#!/bin/sh
# Leo's face, as it was built (portrait: WHO=leo ./gen.sh 11 → out/leo11.png). Lena: see the values in the project notes.
cd "$(dirname "$0")" && CROP_K=2.1 CROP_UP=-0.15 OUT_SCALE=1.5 PAD=380 EYE_Y=246,344 MOUTH_Y=350,550 XLIM=134,432 HAIR_TOP=58 MOUTH=431 PAD_GRAD=1 WALL_Y=500 PAD_FADE=120 python3 make_face.py out/leo11.png 151 260 232 225 leo

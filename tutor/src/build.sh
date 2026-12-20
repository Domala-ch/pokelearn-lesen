#!/bin/sh
# Builds ../tutor.js (course, screens, styles) from the sources in this folder.
# With the argument "face" it also rebuilds ../face.js (Lena's face, drawn on a 2D canvas); that needs: npm i --no-save esbuild
set -e
cd "$(dirname "$0")"
{ echo "/* PokeLearn – Sprachtutorin «Lena». Built from tutor/src – change the sources there, then run tutor/src/build.sh. */"
  node -e 'const fs=require("fs");const css=fs.readFileSync("tutor.css","utf8").replace(/\n+/g,"");process.stdout.write("(function(){if(document.getElementById(\"tuCss\"))return;const s=document.createElement(\"style\");s.id=\"tuCss\";s.textContent="+JSON.stringify(css)+";document.head.appendChild(s)})();\n")'
  cat 01-data.js 02-core.js 03-ui.js 04-modes.js; } > ../tutor.js
node --check ../tutor.js
if [ "$1" = face ]; then npx esbuild face/face2d.js --bundle --format=esm --minify --target=es2020 --outfile=../face.js --log-level=warning; fi

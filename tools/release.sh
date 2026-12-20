#!/bin/sh
# Stamps a new version: index.html (APPV) and version.txt get the same value. Run it before pushing a change to the app,
# so that open copies of the app notice the new version and reload by themselves when nothing is in progress.
# It also rebuilds the French and English text lists (i18n/) from tools/i18n/texts.json and stops if that list has a fault.
cd "$(dirname "$0")/.." && node tools/i18n/build.js >/dev/null && V=$(date +%Y%m%d-%H%M) && sed -i "s/^const APPV=\"[^\"]*\";/const APPV=\"$V\";/" index.html && echo "$V" > version.txt && grep -c "const APPV=\"$V\"" index.html

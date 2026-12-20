#!/bin/sh
# Stamps a new version: index.html (APPV) and version.txt get the same value. Run it before pushing a change to the app,
# so that open copies of the app notice the new version and reload by themselves when nothing is in progress.
cd "$(dirname "$0")/.." && V=$(date +%Y%m%d-%H%M) && sed -i "s/^const APPV=\"[^\"]*\";/const APPV=\"$V\";/" index.html && echo "$V" > version.txt && grep -c "const APPV=\"$V\"" index.html

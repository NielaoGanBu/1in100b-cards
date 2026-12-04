#!/usr/bin/env bash
# Build dist/: copies the site and gives game.js / app.css content-hashed names,
# so phones and the CDN (which cache js/css for 7 days) always fetch a new version.
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=dist
mkdir -p "$OUT/assets"
find "$OUT" -maxdepth 1 -type f \( -name 'game.*.js' -o -name 'app.*.css' -o -name 'index.html' -o -name 'pack-hack.js' \) -delete

hash8() { shasum -a 256 "$1" | cut -c1-8; }
JS="game.$(hash8 game.js).js"
CSS="app.$(hash8 app.css).css"

cp game.js "$OUT/$JS"
cp app.css "$OUT/$CSS"
cp pack-hack.js "$OUT/"
cp assets/*.woff "$OUT/assets/"
sed -e "s#href=\"app.css\"#href=\"$CSS\"#" -e "s#src=\"game.js\"#src=\"$JS\"#" index.html > "$OUT/index.html"

grep -q "$JS" "$OUT/index.html" && grep -q "$CSS" "$OUT/index.html" || { echo "index.html was not rewritten" >&2; exit 1; }
echo "built $OUT: $JS $CSS"

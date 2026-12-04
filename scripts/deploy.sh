#!/usr/bin/env bash
# Back up the live site, upload dist/ and switch index.html last.
# Server details are not stored in the repo: put them in deploy.env.local
# (ignored by git, see deploy.env.example) or pass them as environment variables.
set -euo pipefail
cd "$(dirname "$0")/.."
[ -f deploy.env.local ] && . ./deploy.env.local
: "${DEPLOY_HOST:?set DEPLOY_HOST (server address)}"
: "${DEPLOY_USER:?set DEPLOY_USER (SSH user)}"
: "${DEPLOY_KEY:?set DEPLOY_KEY (SSH private key path)}"
: "${DEPLOY_DIR:?set DEPLOY_DIR (site folder on the server)}"
: "${DEPLOY_BACKUP_DIR:?set DEPLOY_BACKUP_DIR (backup folder on the server)}"
USER_AT="$DEPLOY_USER@$DEPLOY_HOST"
SSH=(ssh -o BatchMode=yes -i "$DEPLOY_KEY")
SCP=(scp -q -o BatchMode=yes -i "$DEPLOY_KEY")

scripts/build.sh
JS=$(ls dist/game.*.js); CSS=$(ls dist/app.*.css)
TS=$(date -u +%Y%m%dT%H%M%SZ)

echo "backup -> $DEPLOY_BACKUP_DIR/index-$TS.tar.gz"
"${SSH[@]}" "$USER_AT" "mkdir -p '$DEPLOY_BACKUP_DIR' && tar -czf '$DEPLOY_BACKUP_DIR/index-$TS.tar.gz' -C '$(dirname "$DEPLOY_DIR")' '$(basename "$DEPLOY_DIR")'"

# new assets first (old ones stay, so the old index.html keeps working), entry page last
"${SCP[@]}" "$JS" "$CSS" dist/pack-hack.js "$USER_AT:$DEPLOY_DIR/"
"${SCP[@]}" dist/assets/*.woff "$USER_AT:$DEPLOY_DIR/assets/"
"${SCP[@]}" dist/index.html "$USER_AT:$DEPLOY_DIR/.index.html.new"
"${SSH[@]}" "$USER_AT" "cd '$DEPLOY_DIR' && chmod 644 *.js *.css .index.html.new assets/* && mv .index.html.new index.html"

# check what the public URL serves
if [ -n "${SITE_URL:-}" ]; then
  for f in "" "$(basename "$JS")" "$(basename "$CSS")"; do
    local_file="dist/${f:-index.html}"
    online=$(curl -fsS "${SITE_URL%/}/$f" | shasum -a 256 | cut -c1-16)
    want=$(shasum -a 256 < "$local_file" | cut -c1-16)
    [ "$online" = "$want" ] && echo "ok   /${f}" || echo "DIFF /${f} (online $online, local $want)"
  done
else
  echo "SITE_URL not set: skipped the online check"
fi

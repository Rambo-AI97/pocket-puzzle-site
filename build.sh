#!/usr/bin/env bash
# Build pocketpuzzle.app into OUT (called by `rambo site build pocketpuzzle`, ~/homeserver/tools/site.sh).
#   site pages (this folder) + pictures/font copied from the app + the public web games at /play.
# The pictures come from ~/puzzle-app at build time, so the site always shows the app's current art.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
out="${1:?usage: build.sh OUT_DIR}"
app="${PUZZLE_APP:-$HOME/puzzle-app}"
mkdir -p "$out"/{img/games,img/menu,img/retro,fonts}
cp "$here"/*.html "$here"/style.css "$here"/site.js "$out"/
cp "$app"/public/icon-192.png "$app"/public/icon-512.png "$out"/img/
cp "$app"/assets/images/games/anim/*-strip.png "$out"/img/games/
cp "$app"/assets/images/menu/*-top-*.webp "$out"/img/menu/
cp "$app"/assets/images/retro-icons/{sparkles,family,phone}.png "$out"/img/retro/
cp "$app"/assets/fonts/*.ttf "$app"/assets/fonts/README.txt "$out"/fonts/

# The games, built for the web with every test switch off.
bash "$app"/scripts/build-web-public.sh "$out/play"
rm -f "$out"/play/sw.js "$out"/play/manifest.json   # home-screen bits belong to the private Rambo build
# Deep links (pocketpuzzle.app/play/warmer) work on any static host: each game route gets the app page.
for g in minesweeper warmer sudoku solitaire apollo stone-garden crossings support settings plus; do
  mkdir -p "$out/play/$g"; cp "$out/play/index.html" "$out/play/$g/index.html"
done
# Cloudflare Pages: any other /play/... address opens the app too.
printf '/play/*  /play/index.html  200\n' > "$out/_redirects"

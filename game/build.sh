#!/bin/sh
# Builds the game into the Android app's assets folder
set -e
cd "$(dirname "$0")"
npx esbuild src/main.js --bundle --minify --format=iife --target=es2020 --outfile=../app/src/main/assets/game.js
cp index.html ../app/src/main/assets/index.html

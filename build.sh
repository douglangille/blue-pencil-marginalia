#!/bin/sh
# Bundles src/plugin.js with engine/ and vendored compromise into main.js (the one file Obsidian loads).
# The engine itself needs no build: the CLI and other tools require engine/ directly.
cd "$(dirname "$0")" || exit 1
[ -d node_modules/esbuild ] || npm ci --no-audit --no-fund --loglevel=error || exit 1
npx esbuild src/plugin.js --bundle --format=cjs --platform=node --target=es2020 \
  --external:obsidian --external:@codemirror/view --external:@codemirror/state \
  --legal-comments=inline --outfile=main.js

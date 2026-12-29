#!/usr/bin/env bash
# Cache wrapper for gh api calls. Usage: ghcache.sh '<endpoint-with-query>'
set -euo pipefail
CACHE_DIR="$HOME/projects/mm0-repos-analysis/cache"
mkdir -p "$CACHE_DIR"
key=$(printf '%s' "$1" | sed 's/[^A-Za-z0-9._-]\+/_/g')
file="$CACHE_DIR/$key.json"
if [[ -s "$file" ]]; then
  cat "$file"
else
  gh api "$1" > "$file"
  cat "$file"
fi

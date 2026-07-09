#!/bin/bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
GH="$ROOT/scripts/bin/gh"

if [[ ! -x "$GH" ]]; then
  echo "Missing scripts/bin/gh. Install GitHub CLI first:"
  echo "  brew install gh"
  exit 1
fi

cd "$ROOT"

if ! "$GH" auth status >/dev/null 2>&1; then
  echo "Log in to GitHub first:"
  echo "  $GH auth login"
  exit 1
fi

"$GH" repo create mesh-the-revival --public --source=. --remote=origin --push

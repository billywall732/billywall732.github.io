#!/bin/sh
# validate-bash.sh — example hook script from the reel.
# On Billy's Windows machine there is no WSL, so Claude Code uses
# validate.ps1 instead (see settings.json). Keep this file for
# macOS / Linux / CI use.
# Block obviously destructive commands. Exit non-zero to block.
case "$1" in
  *'rm -rf /'*|*'rm -rf *'*)
    echo "Blocked: destructive rm command" >&2
    exit 1
    ;;
esac
exit 0

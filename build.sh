#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"
if ! command -v node >/dev/null 2>&1; then
  echo "Node.js is not installed. Install it from https://nodejs.org and run this again."
  exit 1
fi
npm install
case "$(uname -s)" in
  Darwin) npm run dist -- --mac ;;
  *)      npm run dist -- --linux AppImage ;;
esac
echo
echo "Done. Your app is in the dist folder."

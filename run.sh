#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "${SCRIPT_DIR}"

case "${1:-dev}" in
  dev)
    npm run docs:dev
    ;;
  build)
    npm run docs:build
    ;;
  preview)
    npm run docs:preview
    ;;
  validate)
    npm run validate
    ;;
  *)
    echo "Usage: ./run.sh [dev|build|preview|validate]"
    exit 1
    ;;
esac

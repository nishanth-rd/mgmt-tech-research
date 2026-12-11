#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "${SCRIPT_DIR}"

PORT="${PORT:-8083}"
BUILD_DIR="${BUILD_DIR:-/tmp/mgmt-tech-research}"

if ! command -v mdbook >/dev/null 2>&1; then
  echo "mdbook not found in PATH. Install mdBook (e.g. cargo install mdbook) and retry."
  exit 1
fi

case "${1:-serve}" in
  build)
    mkdir -p "${BUILD_DIR}"
    echo "Building mdBook into ${BUILD_DIR}..."
    mdbook build --dest-dir "${BUILD_DIR}"
    ;;
  serve|dev|"")
    mkdir -p "${BUILD_DIR}"
    echo "Serving mdBook from ${BUILD_DIR} on http://localhost:${PORT}/ ..."
    mdbook serve --dest-dir "${BUILD_DIR}" --port "${PORT}"
    ;;
  *)
    echo "Usage: ./run.sh [serve|dev|build]"
    exit 1
    ;;
esac

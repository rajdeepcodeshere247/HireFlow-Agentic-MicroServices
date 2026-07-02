#!/usr/bin/env bash
# Script to clean up generated assets, logs, and docker caches

set -euo pipefail

echo "Cleaning up local build targets and logs..."
find . -name "node_modules" -type d -prune -exec rm -rf '{}' +
find . -name ".next" -type d -prune -exec rm -rf '{}' +
find . -name "dist" -type d -prune -exec rm -rf '{}' +
find . -name "build" -type d -prune -exec rm -rf '{}' +
find . -name "*.log" -type f -delete
find . -name "__pycache__" -type d -prune -exec rm -rf '{}' +

echo "Pruning docker container images and volumes..."
docker system prune -f --volumes || true

echo "Cleanup complete."

#!/usr/bin/env bash
# Script to shut down the microservices stack

set -euo pipefail

echo "Stopping HireFlow microservices stack..."
docker compose down --remove-orphans

echo "Stack shut down successfully."

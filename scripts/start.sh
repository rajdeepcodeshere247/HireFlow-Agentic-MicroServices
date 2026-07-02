#!/usr/bin/env bash
# Script to boot the microservices stack using Docker Compose

set -euo pipefail

echo "Checking environment config..."
if [ ! -f .env ]; then
  if [ -f .env.example ]; then
    echo "Creating .env from .env.example..."
    cp .env.example .env
  else
    echo "No .env or .env.example found! Please create a .env file."
    exit 1
  fi
fi

echo "Booting HireFlow microservices stack..."
docker compose up --build -d

echo "--------------------------------------------------------"
echo "HireFlow Monorepo is starting up in the background."
echo "API Gateway: http://localhost:8080"
echo "Frontend Dashboard: http://localhost:3000"
echo "To check logs, run: docker compose logs -f"
echo "--------------------------------------------------------"

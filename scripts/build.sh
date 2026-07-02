#!/usr/bin/env bash
# Script to install packages and generate client models

set -euo pipefail

echo "Executing monorepo installation..."
npm install

echo "Generating Prisma Client schemas..."
npm run db:generate

echo "Compiling build validation schema..."
npm run db:push --if-present

echo "Build compilation complete."

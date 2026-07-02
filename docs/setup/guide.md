# Developer Setup Guide

This document describes how to boot the HireFlow monorepo locally for testing and configuration.

## Prerequisites

Ensure you have the following runtimes and engines installed:
* **Node.js** (v20.x or higher)
* **Python** (v3.10 or higher)
* **Java SDK** (v17 or higher)
* **GCC Compiler** (g++ compiler executable on system PATH)
* **NATS Server** (running locally on port 4222 if testing without docker)

---

## 1. Quick Setup

Run the standard setup command at the root of the workspace to install dependencies, generate the Prisma client, and seed the postgres database:
```bash
npm run setup
```

This script executes:
1. `npm install` (installs monorepo node packages).
2. `npm run db:generate` (compiles Prisma client schema).
3. `npm run db:push` (syncs schema to active PostgreSQL db).
4. `npm run db:seed` (seeds database mock records).

---

## 2. Environment Variables

Create a local `.env` file at the root using [.env.example](../../.env.example):
```env
DATABASE_URL="postgresql://hireflow:hireflow@localhost:5432/hireflow"
JWT_SECRET="your-development-secret-key"
GEMINI_API_KEY="AIzaSyYourGeminiApiKeyHere"
NATS_URL="nats://localhost:4222"
```

---

## 3. Running Services Independently

You can run individual microservices locally using standard workspace commands:
* **Auth Service**: `npm --workspace @hireflow/auth-service run dev`
* **User Service**: `npm --workspace @hireflow/user-service run dev`
* **Interview Service**: `npm --workspace @hireflow/interview-service run dev`
* **Code Execution Service**: `npm --workspace @hireflow/code-execution-service run dev`
* **Notification Service**: `npm --workspace @hireflow/notification-service run dev`
* **Backend BFF**: `npm --workspace @hireflow/backend run dev`
* **API Gateway**: `npm --workspace @hireflow/gateway run dev`
* **Next.js Frontend**: `npm --workspace @hireflow/frontend run dev`

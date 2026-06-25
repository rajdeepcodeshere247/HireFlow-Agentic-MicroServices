# Backend

The backend is the consolidated BFF and AI integration layer.

## Responsibilities

- Serves dashboard, jobs, resumes, and fallback candidate/interview APIs
- Connects the frontend and gateway to ATS scoring, mock interview, job recommendation, RAG, vector, and orchestration services
- Owns Prisma generation, schema push, and demo data seeding for the monorepo

## Structure

- `server`: Express bootstrap
- `routes`: route map
- `controllers`: request handlers
- `services`: business logic and AI orchestration
- `config`: runtime configuration
- `utils`: Prisma client, HTTP helpers, and Gemini integration
- `middlewares`: shared middleware
- `prisma/seed.js`: deterministic demo seed script

## Main routes

- `GET /api/health`
- `GET /api/dashboard`
- `GET /api/jobs`
- `POST /api/jobs/recommendations`
- `GET /api/resumes`
- `POST /api/resume/generate`
- `POST /api/resume/optimize`
- `POST /api/ats/score`
- `POST /api/mock-interview/start`
- `POST /api/rag/retrieve`
- `POST /api/vector/upsert`
- `GET /api/ai/pipeline/plan`
- `POST /api/ai/pipeline/run`

## Commands

- `npm --workspace @hireflow/backend run dev`
- `npm --workspace @hireflow/backend run prisma:generate`
- `npm --workspace @hireflow/backend run prisma:push`
- `npm --workspace @hireflow/backend run seed`

## Notes

- `database/postgres/schema.prisma` is the canonical schema
- Prisma client generation is run from the backend workspace
- Gemini is optional; the backend falls back to deterministic local logic when AI providers are unavailable

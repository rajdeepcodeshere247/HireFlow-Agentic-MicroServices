# Database

`database` owns the platform persistence layer.

## `postgres`

- `schema.prisma`: canonical Prisma schema for the platform
- Models cover users, jobs, applications, interviews, feedback, resumes, mock interview sessions, notifications, and recordings
- The backend workspace runs `prisma generate`, `db push`, and seeding against this schema

## `redis`

- Holds Redis configuration helpers for caching and queue-oriented extensions
- The current stack starts Redis in Docker for future async workflows and session/cache expansion

## How to work here

- Update `database/postgres/schema.prisma` first when changing persistent contracts
- Regenerate Prisma client with `npm run db:generate`
- Push schema with `npm run db:push`
- Refresh demo data with `npm run db:seed`

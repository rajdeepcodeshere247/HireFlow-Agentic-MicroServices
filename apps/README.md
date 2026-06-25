# Apps

`apps` contains the user-facing frontend and the edge gateway.

## `frontend`

- Framework: Next.js App Router
- Role: product UI for recruiters and candidates
- Key pages: dashboard, interviews, candidates, jobs, resume builder, mock interview, AI studio
- Runtime dependency: set `NEXT_PUBLIC_BACKEND_URL` to the gateway URL

## `gateway`

- Framework: Express + `http-proxy-middleware`
- Role: single entrypoint for browser and external API consumers
- Routes:
  - `/api/auth/*` -> auth service
  - `/api/candidates*`, `/api/team*` -> user service
  - `/api/interviews*` -> interview service
  - `/api/notifications*` -> notification service
  - `/api/recordings*` -> recording service
  - `/api/code-execution/*` -> code execution service
  - remaining `/api/*` -> backend BFF

## How to extend

- Add new UI flows under `frontend/app`
- Keep gateway routing explicit in `gateway/src/index.js`
- When adding a new domain service, expose its health route and register a dedicated gateway prefix

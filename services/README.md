# Services

`services` contains domain-focused Node microservices that sit behind the API gateway and use the shared PostgreSQL database through Prisma.

## Shared runtime

- `shared/platform.js`: common Express bootstrap, Prisma client, async handler, and service startup helper

## Services

- `auth-service`: register, login, JWT token introspection, and user listing
- `user-service`: candidate directory, candidate detail, and internal team listing
- `interview-service`: interview CRUD, feedback capture, and interview-triggered notifications
- `notification-service`: notification feed and read-state updates
- `recording-service`: interview recording metadata management
- `code-execution-service`: executes JavaScript or Python snippets for coding workflows

## Implementation notes

- All database-backed services expect `DATABASE_URL`
- The gateway is the preferred public entrypoint; services are internal by design
- Health checks return both service status and database connectivity where relevant
- Add new services by reusing `shared/platform.js` and exposing a narrow route surface
